"use client";
import React, { useEffect, useRef } from "react";
import { MapPin, CloudSun } from "lucide-react";
function Terrain({ paused = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = -Infinity;
    function draw(time) {
      const phase = paused || motion.matches ? 0 : time * 0.00032;
      ctx.clearRect(0, 0, 900, 240);
      for (let row = 0; row < 55; row++) {
        const z = row / 55;
        ctx.fillStyle = `rgba(124,255,210,${0.13 + 0.78 * Math.pow(Math.sin(z * Math.PI), 3)})`;
        const size = 1 + z * 1.25;
        for (let col = 0; col < 183; col++) {
          const x = col * 5 + (row % 2) * 2.5;
          const u = x / 900;
          const ripple = Math.sin(phase + u * 11 + z * 4);
          const ridge = Math.exp(
            -Math.pow((u - 0.68 + 0.17 * z + 0.035 * ripple) * 6, 2),
          );
          const y =
            94 +
            126 * z -
            100 * ridge +
            30 * Math.sin(u * 12 - 4 * z + 0.55 * ripple) +
            10 * ripple;
          ctx.fillRect(x, y, size, size);
        }
      }
    }
    function tick(t) {
      if (t - last > 55 || paused || motion.matches) {
        draw(t);
        last = t;
      }
      if (!(paused || motion.matches)) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    const restart = () => {
      observer.disconnect();
      observer.observe(canvas);
    };
    restart();
    motion.addEventListener("change", restart);
    return () => {
      motion.removeEventListener("change", restart);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return <canvas ref={ref} width="900" height="240" aria-hidden="true" />;
}

export default function WeatherCard({
  city = "San Diego",
  temp = 24,
  condition = "Partly cloudy",
} = {}) {
  return (
    <div className="f-weather-card">
      <style>{`
.f-weather-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-weather-card * { box-sizing:border-box}
 .f-weather-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-weather-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-weather-card button:active { scale:.96}
 .f-weather-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-weather-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-weather-card button:disabled { opacity:.48; cursor:default}
.f-weather-card { --acc:#2fe6a7}
.f-weather-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-weather-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-weather-card strong { letter-spacing:-.045em; font-weight:520}
.f-weather-card b { font-weight:550}
.f-weather-card input { accent-color:var(--acc)}
.f-weather-card { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-weather-card section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-weather-card a { color:var(--tx); text-decoration:none}
.f-weather-card a:hover { color:var(--acc)}
.f-weather-card strong { font-size:24px}
.f-weather-card img { object-fit:cover; width:100%; border-radius:7px}
.f-weather-card canvas { position:absolute; pointer-events:none; width:140%; left:-20%; bottom:0; z-index:-1; opacity:.52}
.f-weather-card { height:196px; justify-content:space-between; background:#07110e}
.f-weather-card section { justify-content:flex-start}
.f-weather-card strong { font-size:56px; line-height:1}
 @media(prefers-reduced-motion:reduce) { .f-weather-card,.f-weather-card * { animation:none!important; transition:none!important}
}

`}</style>
      <Terrain />
      <section>
        <MapPin size={15} />
        {city}
      </section>
      <strong>{temp}°</strong>
      <section>
        <CloudSun size={21} />
        {condition}
      </section>
    </div>
  );
}
