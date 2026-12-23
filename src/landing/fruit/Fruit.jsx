import { useEffect, useRef, useState } from "react";
import FruitStill from "./FruitStill.jsx";
import { useNearView, useReducedMotion } from "../hooks.js";
import { dropFragment, dropVertex, fragment, vertex } from "./shader.js";
import "./fruit.css";

const TAU = Math.PI * 2;
const SLOT = TAU / 10;
const DEG = Math.PI / 180;
const DROPS = 24;
const BURST = 0.9;
const MAX_DPR = 1.5;
const MAX_PIXELS = 2.6e6;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, t) => a + (b - a) * t;
const damp = (a, b, rate, dt) => b + (a - b) * Math.exp(-rate * dt);
const smooth = (lo, hi, v) => {
  const t = clamp((v - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
const unit = (v) => {
  const l = Math.hypot(...v);
  return v.map((n) => n / l);
};
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

const slotOf = (value) => (((Math.round(Number(value) || 0) % 10) + 10) % 10);
const peelOf = (value) => clamp(Number(value) || 0, 0, 1);

// Camera 38deg above the horizon, six radii out. Lights share its world frame.
const SIN = Math.sin(38 * DEG);
const COS = Math.cos(38 * DEG);
const VIEW = {
  uCam: [0, 6 * SIN, 6 * COS],
  uRight: [1, 0, 0],
  uUp: [0, COS, -SIN],
  uFwd: [0, -SIN, -COS],
  uKey: unit([-0.5, 0.846, 0.1]),
  uRim: unit([0.6, 0.2, -0.77]),
  uBack: unit([-0.1, 0.35, -0.93]),
};

// World vector into the space of a fruit turned by yaw, then pitched.
function untilt([x, y, z], pitch, yaw) {
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const y1 = y * cp + z * sp;
  const z1 = z * cp - y * sp;
  return [x * cy - z1 * sy, y1, x * sy + z1 * cy];
}

// The rind arc for a given opening, and where the stem rides on its back tip.
function rindShape(open) {
  const k = 1 - 0.5 * open;
  const length = mix(Math.PI, 2.2, open);
  const oblate = mix(0.94, 1, open);
  const sin = Math.sin(length * k);
  const cos = Math.cos(length * k);
  const out = [0, -cos, -sin];
  const along = [0, sin, -cos];
  const stem = unit(out.map((v, i) => v + along[i] * 0.8 * open));
  const leafD = unit([0.7, 0, 0].map((v, i) => v + along[i] * 0.6 + out[i] * 0.35));
  const lean = out[1] * leafD[1] + out[2] * leafD[2];
  const leafM = unit(out.map((v, i) => v - leafD[i] * lean));
  return {
    uArc: [k, 1 / k, length + 0.1 * (1 - open), 0.16 * open],
    uOblate: oblate,
    uTip: [0, (-1 + (1 - cos) / k) * oblate - 0.05 * (1 - open), -sin / k],
    uStem: stem,
    uLeafD: leafD,
    uLeafM: leafM,
    uLeafS: cross(leafD, leafM),
    uBound: [1.5 + 0.8 * open, 1.6 - 0.6 * open * open],
  };
}

function startProgram(gl, vertexSource, fragmentSource, attribute) {
  const program = gl.createProgram();
  const shaders = [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ].map(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.bindAttribLocation(program, 0, attribute);
  gl.linkProgram(program);
  return { program, shaders, at: {} };
}

function finishProgram(gl, item) {
  if (!gl.getProgramParameter(item.program, gl.LINK_STATUS)) {
    const logs = item.shaders.map((shader) => gl.getShaderInfoLog(shader));
    const detail = [...logs, gl.getProgramInfoLog(item.program)].filter(Boolean).join(" ");
    throw new Error(detail.trim() || "shader link failed");
  }
  const count = gl.getProgramParameter(item.program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(item.program, i);
    item.at[name.replace("[0]", "")] = gl.getUniformLocation(item.program, name);
  }
}

function setUniforms(gl, item, values) {
  for (const name in values) {
    const at = item.at[name];
    if (!at) continue;
    const value = values[name];
    if (typeof value === "number") gl.uniform1f(at, value);
    else if (value.length === 2) gl.uniform2fv(at, value);
    else if (value.length === 3) gl.uniform3fv(at, value);
    else if (value.length === 4) gl.uniform4fv(at, value);
    else gl.uniform1fv(at, value);
  }
}

/**
 * Owns one canvas and its GL context. `read()` returns the latest
 * { selected, peel, paused, reduced, visible }.
 */
function createEngine(host, read, { onDraw, onLost }) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl) {
    console.warn("Tangerine: WebGL is unavailable, keeping the still.");
    return null;
  }
  host.append(canvas);

  let main = null;
  let drops = null;
  let buffers = [];
  let ready = false;
  let drawn = false;
  let dead = false;
  let dirty = true;
  let raf = 0;
  let poll = 0;
  let last = 0;
  let clock = 0;
  let burst = -1;
  let scale = 1;
  let frames = 0;
  let elapsed = 0;
  let width = host.clientWidth;
  let height = host.clientHeight;

  const first = read();
  let slot = slotOf(first.selected);
  let spinTo = -slot * SLOT;
  let spin = spinTo;
  let peel = peelOf(first.peel);
  const pulls = Array.from({ length: 10 }, (_, i) => (i === slot ? 1 : 0));
  const pullData = new Float32Array(10);
  const aim = { yaw: 0, pitch: 0 };
  const tilt = { yaw: 0, pitch: 0, vYaw: 0, vPitch: 0 };

  const isStatic = (now) => now.paused || now.reduced;

  function retarget(now) {
    const next = slotOf(now.selected);
    if (next === slot) return;
    slot = next;
    // Shortest way round, so 9 to 0 is a single step.
    const delta = -slot * SLOT - spinTo;
    spinTo += delta - TAU * Math.round(delta / TAU);
  }

  function advance(now, dt) {
    retarget(now);
    clock += dt;
    spin = damp(spin, spinTo, 4.2, dt);
    peel = damp(peel, peelOf(now.peel), 2.6, dt);
    for (let i = 0; i < 10; i++) pulls[i] = damp(pulls[i], i === slot ? 1 : 0, 4.6, dt);
    tilt.vYaw += ((aim.yaw - tilt.yaw) * 38 - tilt.vYaw * 9) * dt;
    tilt.vPitch += ((aim.pitch - tilt.pitch) * 38 - tilt.vPitch * 9) * dt;
    tilt.yaw += tilt.vYaw * dt;
    tilt.pitch += tilt.vPitch * dt;
    if (burst >= 0) {
      burst += dt;
      if (burst > BURST) burst = -1;
    }
  }

  function settle(now) {
    retarget(now);
    spin = spinTo;
    peel = peelOf(now.peel);
    for (let i = 0; i < 10; i++) pulls[i] = i === slot ? 1 : 0;
    burst = -1;
    if (now.reduced) {
      clock = 0;
      aim.yaw = aim.pitch = 0;
      tilt.yaw = tilt.pitch = tilt.vYaw = tilt.vPitch = 0;
    }
  }

  function draw() {
    if (!width || !height || gl.isContextLost()) return false;
    const density =
      Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(MAX_PIXELS / (width * height))) *
      scale;
    const w = Math.max(1, Math.round(width * density));
    const h = Math.max(1, Math.round(height * density));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const least = Math.min(w, h);
    const breath = 1 - Math.sin(clock * 0.9) * 0.008;
    const pitch = tilt.pitch + Math.sin(clock * 0.27) * 0.018;
    const yaw = tilt.yaw + Math.sin(clock * 0.35) * 0.045;
    const camera = {
      uCentre: [w / 2, h / 2 - least * 0.025],
      uPix: (mix(2.7, 4.1, peel) * breath) / least,
    };
    for (const name in VIEW) camera[name] = untilt(VIEW[name], pitch, yaw);

    const freed = smooth(0.45, 1, peel);
    for (let i = 0; i < 10; i++) pullData[i] = pulls[i] * freed;

    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.useProgram(main.program);
    setUniforms(gl, main, camera);
    setUniforms(gl, main, rindShape(peel));
    setUniforms(gl, main, { uOpen: peel, uSpin: spin, uPull: pullData });
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[0]);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (burst >= 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(drops.program);
      setUniforms(gl, drops, camera);
      setUniforms(gl, drops, { uRes: [w, h], uAge: burst });
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[1]);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, DROPS);
    }
    dirty = false;
    if (!drawn && !gl.isContextLost()) {
      drawn = true;
      onDraw();
    }
    return true;
  }

  // Lower the resolution when frames run long. Never raised again, so it
  // cannot oscillate.
  function measure(delta) {
    if (delta > 100) return;
    elapsed += delta;
    if (++frames < 40) return;
    if (elapsed / frames > 22) scale = Math.max(0.5, scale * 0.8);
    frames = 0;
    elapsed = 0;
  }

  function tick(time) {
    raf = 0;
    if (dead || !ready) return;
    const now = read();
    if (isStatic(now)) {
      last = 0;
      settle(now);
      draw();
      return;
    }
    const delta = last ? time - last : 1000 / 60;
    if (last) measure(delta);
    last = time;
    advance(now, clamp(delta / 1000, 0, 0.05));
    draw();
    if (now.visible && !document.hidden) raf = requestAnimationFrame(tick);
    else last = 0;
  }

  function sync(changed = false) {
    if (changed) dirty = true;
    if (dead || !ready) return;
    const now = read();
    const wanted =
      !document.hidden &&
      (!drawn || (now.visible && (!isStatic(now) || dirty)));
    if (wanted && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    } else if (!wanted && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
  }

  function release() {
    for (const item of [main, drops]) {
      if (!item) continue;
      item.shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteProgram(item.program);
    }
    buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    main = drops = null;
    buffers = [];
  }

  function halt() {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(poll);
    raf = poll = 0;
    last = 0;
    ready = false;
  }

  function dispose() {
    if (dead) return;
    dead = true;
    halt();
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", build);
    release();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  }

  function fail(error) {
    console.warn("Tangerine: 3D view unavailable, keeping the still.", error.message);
    onLost();
    dispose();
  }

  function build() {
    if (dead) return;
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    try {
      main = startProgram(gl, vertex, fragment, "aPos");
      drops = startProgram(gl, dropVertex, dropFragment, "aSeed");
      const seeds = Float32Array.from({ length: DROPS * 4 }, Math.random);
      buffers = [new Float32Array([-1, -1, 3, -1, -1, 3]), seeds].map((data) => {
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        return buffer;
      });
      gl.enableVertexAttribArray(0);
    } catch (error) {
      if (!gl.isContextLost()) fail(error);
      return;
    }

    const finish = () => {
      poll = 0;
      // A lost context reports nothing useful; its own event handles recovery.
      if (dead || gl.isContextLost()) return;
      const compiling =
        parallel &&
        [main, drops].some(
          (item) => !gl.getProgramParameter(item.program, parallel.COMPLETION_STATUS_KHR),
        );
      if (compiling) {
        poll = requestAnimationFrame(finish);
        return;
      }
      try {
        finishProgram(gl, main);
        finishProgram(gl, drops);
      } catch (error) {
        if (!gl.isContextLost()) fail(error);
        return;
      }
      ready = true;
      sync(true);
    };
    poll = requestAnimationFrame(finish);
  }

  function lost(event) {
    event.preventDefault();
    halt();
    drawn = false;
    burst = -1;
    main = drops = null;
    buffers = [];
    onLost();
  }

  function onVisibility() {
    sync();
  }

  const observer = new ResizeObserver(([entry]) => {
    const next = entry.contentRect;
    if (!next.width || !next.height) return;
    if (next.width === width && next.height === height) return;
    width = next.width;
    height = next.height;
    sync(true);
  });
  observer.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", build);
  build();

  return {
    sync,
    dispose,
    tilt(yaw, pitch) {
      aim.yaw = yaw;
      aim.pitch = pitch;
    },
    burst() {
      const now = read();
      if (!drawn || !now.visible || document.hidden || isStatic(now)) return;
      burst = 0;
    },
  };
}

export default function Fruit({
  selected = 0,
  peel = 1,
  paused = false,
  pulse = 0,
  onReady,
  className = "",
}) {
  const [viewRef, near, visible] = useNearView();
  const reduced = useReducedMotion();
  const [live, setLive] = useState(false);
  const host = useRef(null);
  const engine = useRef(null);
  const latest = useRef({ selected, peel, paused, reduced, visible });
  const readyCallback = useRef(onReady);
  const announced = useRef(false);
  const lastPulse = useRef(pulse);

  useEffect(() => {
    readyCallback.current = onReady;
  }, [onReady]);

  useEffect(() => {
    Object.assign(latest.current, { selected, peel, paused, reduced });
    engine.current?.sync(true);
  }, [selected, peel, paused, reduced]);

  useEffect(() => {
    latest.current.visible = visible;
    engine.current?.sync();
  }, [visible]);

  useEffect(() => {
    const fired = pulse > lastPulse.current;
    lastPulse.current = pulse;
    if (fired) engine.current?.burst();
  }, [pulse]);

  useEffect(() => {
    if (!near || !host.current) return;
    const made = createEngine(host.current, () => latest.current, {
      onDraw() {
        setLive(true);
        if (announced.current) return;
        announced.current = true;
        readyCallback.current?.();
      },
      onLost: () => setLive(false),
    });
    engine.current = made;
    return () => {
      engine.current = null;
      made?.dispose();
      setLive(false);
    };
  }, [near]);

  useEffect(() => {
    const wrapper = host.current?.parentElement;
    const area = wrapper?.closest("section") ?? wrapper?.parentElement;
    if (!area || reduced) return;
    const move = (event) => {
      if (event.pointerType === "touch") return;
      const box = area.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const x = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1);
      const y = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1);
      engine.current?.tilt(x * 7 * DEG, y * 5 * DEG);
    };
    const rest = () => engine.current?.tilt(0, 0);
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", rest, { passive: true });
    area.addEventListener("pointercancel", rest, { passive: true });
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", rest);
      area.removeEventListener("pointercancel", rest);
      rest();
    };
  }, [reduced]);

  return (
    <div
      ref={viewRef}
      className={`tl-fruit${live ? " is-live" : ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <div className="tl-fruit-still">
        <FruitStill selected={selected} />
      </div>
      <div className="tl-fruit-host" ref={host} />
    </div>
  );
}
