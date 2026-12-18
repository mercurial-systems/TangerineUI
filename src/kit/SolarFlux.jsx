"use client";
import React, { useRef } from "react";

export default function SolarFlux({
  color = "#ff793e",
  speed = 1,
  paused = false,
} = {}) {
  const ref = useRef(null),
    clock = useRef({ time: 0, x: 0, y: 0 });
  React.useEffect(() => {
    const c = ref.current,
      g = c.getContext("2d");
    let { time, x, y } = clock.current;
    let frame,
      last = 0,
      visible = false,
      mx = x,
      my = y;
    const tau = Math.PI * 2,
      { cos, sin, pow, abs } = Math;
    let seed = 7321;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const stars = Array.from({ length: 1900 }, () => [
      rand() * 2 - 1,
      rand() * 2 - 1,
      rand(),
      rand(),
    ]);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      const w = c.width,
        h = c.height,
        s = Math.min(w / 1.35, h);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1;
      g.fillStyle = "#080809";
      g.fillRect(0, 0, w, h);
      g.translate(w * 0.5, h * 0.5);
      g.scale(s, s);
      const t = time * 0.00036 + 1.4;
      x += (mx - x) * 0.045;
      y += (my - y) * 0.045;
      g.translate(x * 0.036, y * 0.033);
      g.globalCompositeOperation = "lighter";
      function glow(px, py, r, a) {
        const grad = g.createRadialGradient(px, py, 0, px, py, r);
        grad.addColorStop(0, color);
        grad.addColorStop(1, color + "00");
        g.fillStyle = grad;
        g.globalAlpha = a;
        g.fillRect(px - r, py - r, r * 2, r * 2);
      }

      g.scale(0.91, 0.91);
      g.rotate(-0.48 + x * 0.24);
      glow(0, 0, 0.69, 0.17);
      glow(0.25, 0.06, 0.36, 0.23);
      glow(-0.28, -0.12, 0.32, 0.18);
      g.fillStyle = color;
      for (const [a, b, k, z] of stars) {
        const r = 0.22 + 0.72 * k * k,
          u = t * 0.12 * z + a * 6;
        g.globalAlpha = 0.2 + 0.7 * z;
        g.fillRect(
          cos(u) * r,
          sin(u) * r * 0.76 + b * 0.11,
          0.0006 + 0.0024 * z * z,
          0.0008 + 0.0018 * z,
        );
      }
      for (let j = 0; j < 235; j++) {
        const f = j / 235,
          p = f * tau + t * 0.56,
          b = sin(p),
          d = cos(p),
          fuzz = sin(j * 245.34) * 0.008;
        g.strokeStyle = j % 5 === 0 ? "#ffbb73" : color;
        g.lineWidth = j % 11 === 0 ? 0.00155 : 0.00086;
        g.globalAlpha = 0.21 + 0.31 * pow(cos(p * 4), 8);
        g.beginPath();
        for (let i = 0; i <= 230; i++) {
          const a = (i / 230) * tau,
            u = a * 4 - t * 0.64 + p + 0.52 * sin(2 * a + t),
            v = a * 2 + t * 0.55;
          const r =
            0.387 +
            0.084 * cos(u) +
            0.076 * sin(v + p) +
            0.021 * sin(5 * a + t + p) +
            0.022 * sin(a - t) +
            fuzz;
          const z = 0.135 * sin(u) + 0.053 * cos(a * 2 + p - t) + 0.012 * b;
          const X = cos(a) * r * 1.12 + 0.042 * sin(v + p) + 0.014 * d;
          const Y =
            sin(a) * r * (0.625 + 0.1 * y) + z * 0.82 + 0.043 * cos(2 * a + t);
          g.lineTo(X, Y);
        }
        g.stroke();
      }
    }
    function tick(now) {
      if (!visible || paused || reduced) return;
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      time += Math.min(60, now - last) * speed;
      last = now;
      draw();
    }
    function resize() {
      const d = Math.min(devicePixelRatio, 1.6);
      c.width = Math.max(1, c.clientWidth * d);
      c.height = Math.max(1, c.clientHeight * d);
      draw();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        draw();
        frame = requestAnimationFrame(tick);
      }
    });
    io.observe(c);
    function move(e) {
      const b = c.getBoundingClientRect();
      mx = (e.clientX - b.x) / b.width - 0.5;
      my = (e.clientY - b.y) / b.height - 0.5;
    }
    function leave() {
      mx = my = 0;
    }
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    return () => {
      clock.current = { time, x, y };
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
    };
  }, [color, speed, paused]);
  return (
    <div className="f-solar-flux">
      <style>{`
.f-solar-flux { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-solar-flux * { box-sizing:border-box}
 .f-solar-flux :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-solar-flux button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-solar-flux button:active { scale:.96}
 .f-solar-flux { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-solar-flux :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-solar-flux button:disabled { opacity:.48; cursor:default}
.f-solar-flux { --acc:#ff793e}
.f-solar-flux { width:100%; height:100%; overflow:hidden; background:#080809}
.f-solar-flux canvas { position:absolute; width:100%; height:100%; inset:0; touch-action:pan-y}
.f-solar-flux canvas { filter:saturate(.84)}
 @media(prefers-reduced-motion:reduce) { .f-solar-flux,.f-solar-flux * { animation:none!important; transition:none!important}
}

`}</style>
      <canvas ref={ref} aria-label="Solar Flux" />
    </div>
  );
}
