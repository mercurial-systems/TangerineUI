"use client";
import React, { useEffect, useRef } from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
const MapPin = (props) => (
  <BridleIcon {...props}>
    <path d="M12 21.52C8.75 16.64 5.5 14.05 5.5 9.5A6.5 6.5 0 0 1 18.5 9.5C18.5 14.05 15.25 16.64 12 21.52ZM9.6 9.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z" />
  </BridleIcon>
);
function CloudSun(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6.5 19.5A3.5 3.5 0 0 1 6.22 12.51A4.8 4.8 0 0 1 15.79 13.34A3.2 3.2 0 1 1 17 19.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6.5 19.5A3.5 3.5 0 0 1 6.22 12.51A4.8 4.8 0 0 1 15.79 13.34A3.2 3.2 0 1 1 17 19.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M15.5 3.6L15.5 2.2M18.96 5.04L19.95 4.05M20.4 8.5L21.8 8.5M18.96 11.96L19.95 12.95M15.5 13.4L15.5 14.8M12.04 11.96L11.05 12.95M10.6 8.5L9.2 8.5M12.04 5.04L11.05 4.05" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M12.3 8.5a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0Z" />
      </g>
      <path d="M6.5 19.5A3.5 3.5 0 0 1 6.22 12.51A4.8 4.8 0 0 1 15.79 13.34A3.2 3.2 0 1 1 17 19.5Z" />
    </BridleIcon>
  );
}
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
