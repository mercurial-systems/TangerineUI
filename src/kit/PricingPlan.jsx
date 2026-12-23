"use client";
import React, { useState, useEffect, useRef } from "react";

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
function Layers(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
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
          d="M12 3 21 8l-9 5-9-5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M3 16.5l9 5 9-5" />
      <g mask={`url(#${id}1)`}>
        <path d="M3 12.5l9 5 9-5" />
      </g>
      <path d="M12 3 21 8l-9 5-9-5Z" />
    </BridleIcon>
  );
}
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);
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

export default function PricingPlan({
  name = "Studio",
  month = 10,
  year = 90,
  details = "Unlimited seats and projects",
  onSelect,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-pricing-plan">
      <style>{`
.f-pricing-plan { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pricing-plan * { box-sizing:border-box}
 .f-pricing-plan :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pricing-plan button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pricing-plan button:active { scale:.96}
 .f-pricing-plan { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pricing-plan :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pricing-plan button:disabled { opacity:.48; cursor:default}
.f-pricing-plan { --acc:#2fe6a7}
.f-pricing-plan { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-pricing-plan { flex-direction:column; align-items:stretch}
.f-pricing-plan strong { font-size:23px; letter-spacing:-.04em}
.f-pricing-plan small { color:#b0b1bc}
.f-pricing-plan section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-pricing-plan p { margin:0}
.f-pricing-plan a { color:#8ab3ff}
.f-pricing-plan img { width:100%; object-fit:cover; border-radius:10px}
.f-pricing-plan button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-pricing-plan section button { padding:6px; background:#eef2ff; color:#2356ff}
.f-pricing-plan { letter-spacing:-.018em; font-size:13px}
.f-pricing-plan input,.f-pricing-plan select,.f-pricing-plan textarea { outline-offset:2px; accent-color:var(--acc)}
.f-pricing-plan :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-pricing-plan button:disabled { opacity:.55; cursor:default}
.f-pricing-plan { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-pricing-plan strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-pricing-plan button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-pricing-plan button:hover { filter:brightness(1.15); translate:0 -1px}
.f-pricing-plan :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-pricing-plan input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-pricing-plan input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-pricing-plan input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-pricing-plan small { color:#b0b0bc}
.f-pricing-plan { background:radial-gradient(ellipse at 90% -20%,#634d97,transparent 65%),linear-gradient(135deg,#241f31,#18161e); padding:26px; gap:14px}
.f-pricing-plan section { font-size:17px; letter-spacing:-.03em}
.f-pricing-plan section button { color:#f6f0ff; background:#ffffff12; border-radius:30px; font-size:12px; padding:7px 12px}
.f-pricing-plan strong { font-size:37px}
.f-pricing-plan p { color:#bbb5c8; display:flex; gap:8px; align-items:center}
.f-pricing-plan>button { background:linear-gradient(#eee9ff,#c9b6fe); font-weight:600; color:#262032; margin-top:7px}
.f-pricing-plan section button { margin-left:auto}
.f-pricing-plan strong { font-size:45px; font-weight:520; letter-spacing:-.065em}
.f-pricing-plan small { font-size:16px; letter-spacing:0; color:#cdc2e4}
.f-pricing-plan p { margin:0 0 6px}
.f-pricing-plan p svg { color:#b9f6d1}
.f-pricing-plan { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-pricing-plan :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-pricing-plan { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-pricing-plan small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-pricing-plan strong { letter-spacing:-.045em; font-weight:520}
.f-pricing-plan b { font-weight:550}
.f-pricing-plan input { accent-color:var(--acc)}
.f-pricing-plan :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-pricing-plan :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-pricing-plan :is(input,textarea)::placeholder { color:#898f8c}
.f-pricing-plan :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-pricing-plan button { border-radius:8px; box-shadow:none}
.f-pricing-plan button:hover { filter:brightness(1.16)}
.f-pricing-plan input[type=checkbox] { accent-color:var(--acc)}
.f-pricing-plan section svg { color:var(--acc)}
.f-pricing-plan>section>small { font:10.5px var(--mono)}
.f-pricing-plan>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-pricing-plan>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-pricing-plan>section:first-of-type>svg { color:var(--acc)}
.f-pricing-plan>button:last-of-type,.f-pricing-plan form button[type=submit] { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-pricing-plan canvas { position:absolute; pointer-events:none; width:140%; left:-20%; bottom:0; z-index:-1; opacity:.52}
.f-pricing-plan { overflow:hidden}
.f-pricing-plan canvas { top:37px; left:34%; width:98%; opacity:.66}
.f-pricing-plan strong { font-size:39px}
.f-pricing-plan section button { border:1px solid var(--ln2); background:#131313}
.f-pricing-plan>button:last-of-type { background:var(--acc); color:var(--ink)}
 @media(prefers-reduced-motion:reduce) { .f-pricing-plan,.f-pricing-plan * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Layers size={19} />
        {name}
        <button onClick={() => set(!v)}>{v ? "Yearly" : "Monthly"} ↻</button>
      </section>
      <strong>
        ${v ? year : month} <small>/ {v ? "yr" : "mo"}</small>
      </strong>
      <p>
        <Check size={15} />
        {details}
      </p>
      <button onClick={() => onSelect?.(v ? "year" : "month")}>
        Choose plan <ArrowRight size={16} />
      </button>
      <Terrain />
    </div>
  );
}
