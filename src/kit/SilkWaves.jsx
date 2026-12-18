"use client";
import React, { useRef } from "react";

export default function SilkWaves({
  color = "#2fe6a7",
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

      glow(0.19, -0.08, 0.63, 0.32);
      glow(-0.36, 0.17, 0.4, 0.26);
      g.rotate(-0.26 + x * 0.24);
      for (let j = 0; j < 156; j++) {
        const f = j / 155;
        g.setLineDash(j % 5 ? [0.002, 0.004] : []);
        g.lineWidth = 0.0017;
        g.globalAlpha = 0.19 + 0.47 * pow(f, 6);
        g.strokeStyle = j % 6 ? "#138862" : j % 12 ? color : "#91dafa";
        if (j < 96) g.strokeStyle = j % 3 ? color : "#b4fff0";
        g.beginPath();
        for (let i = 0; i < 220; i++) {
          const a = (i - 110) / 92;
          const ridge = Math.exp(
            -Math.pow(
              (a - 0.18 + 0.17 * f + 0.035 * sin(t + a * 11 + f * 4)) * 6,
              2,
            ),
          );
          g.lineTo(
            a,
            -0.13 * ridge +
              0.18 * sin(a * 5 + t + f * 2.8) +
              0.07 * sin(a * 8 - t + f) +
              0.29 * (f - 0.5) +
              y * 0.18 * cos(a * 3 + f),
          );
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
    <div className="f-silk-waves">
      <style>{`
.f-silk-waves { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-silk-waves * { box-sizing:border-box}
 .f-silk-waves :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-silk-waves button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-silk-waves button:active { scale:.96}
 .f-silk-waves { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-silk-waves :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-silk-waves button:disabled { opacity:.48; cursor:default}
.f-silk-waves { --acc:#2fe6a7}
.f-silk-waves { width:100%; height:100%; overflow:hidden; background:#080809}
.f-silk-waves canvas { position:absolute; width:100%; height:100%; inset:0; touch-action:pan-y}
.f-silk-waves canvas { opacity:.96}
 @media(prefers-reduced-motion:reduce) { .f-silk-waves,.f-silk-waves * { animation:none!important; transition:none!important}
}

`}</style>
      <canvas ref={ref} aria-label="Silk Waves" />
    </div>
  );
}
