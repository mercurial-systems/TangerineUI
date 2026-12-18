"use client";
import React, { useRef } from "react";

export default function StarPassage({
  color = "#91dafa",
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

      glow(0, 0, 0.53, 0.2);
      g.rotate(t * 0.24);
      for (let [a, b, k, z] of stars) {
        let r = 0.025 + pow((k + t * 0.16) % 1, 3) * 0.92,
          u = a * tau + sin(t + r * 4) * 0.48;
        g.strokeStyle = z > 0.73 ? "#2fe6a7" : color;
        g.globalAlpha = Math.min(1, r * 3);
        g.lineWidth = 0.0006 + z * 0.0017;
        g.beginPath();
        g.moveTo(r * cos(u), r * sin(u));
        g.lineTo((r + r * r * 0.6) * cos(u), (r + r * r * 0.6) * sin(u));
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
    <div className="f-star-passage">
      <style>{`
.f-star-passage { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-star-passage * { box-sizing:border-box}
 .f-star-passage :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-star-passage button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-star-passage button:active { scale:.96}
 .f-star-passage { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-star-passage :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-star-passage button:disabled { opacity:.48; cursor:default}
.f-star-passage { --acc:#91dafa}
.f-star-passage { width:100%; height:100%; overflow:hidden; background:#080809}
.f-star-passage canvas { position:absolute; width:100%; height:100%; inset:0; touch-action:pan-y}
.f-star-passage canvas { opacity:.94}
 @media(prefers-reduced-motion:reduce) { .f-star-passage,.f-star-passage * { animation:none!important; transition:none!important}
}

`}</style>
      <canvas ref={ref} aria-label="Star Passage" />
    </div>
  );
}
