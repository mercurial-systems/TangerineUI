"use client";
import React, { useState, useEffect } from "react";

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
function Timer(props) {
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
          d="M4.5 13.5a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 2.5h4M12 2.5V6M18.5 7l1.5-1.5" />
      </g>
      <path d="M4.5 13.5a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0ZM12 13.5V9.2" />
      <path d="M12 13.5h.01" strokeWidth="2.2" />
    </BridleIcon>
  );
}

export default function Stopwatch({} = {}) {
  const [v, set] = useState(0);
  const [active, run] = useState(false);
  useEffect(() => {
    if (!active) return;
    let t = performance.now() - v,
      id = setInterval(() => set(performance.now() - t), 30);
    return () => clearInterval(id);
  }, [active]);
  return (
    <div className="f-stopwatch">
      <style>{`
.f-stopwatch { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-stopwatch * { box-sizing:border-box}
 .f-stopwatch :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-stopwatch button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-stopwatch button:active { scale:.96}
 .f-stopwatch { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-stopwatch :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-stopwatch button:disabled { opacity:.48; cursor:default}
.f-stopwatch { --acc:#2fe6a7}
.f-stopwatch { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-stopwatch { flex-direction:column; align-items:stretch}
.f-stopwatch strong { font-size:23px; letter-spacing:-.04em}
.f-stopwatch small { color:#b0b1bc}
.f-stopwatch section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-stopwatch p { margin:0}
.f-stopwatch a { color:#8ab3ff}
.f-stopwatch img { width:100%; object-fit:cover; border-radius:10px}
.f-stopwatch button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-stopwatch { letter-spacing:-.018em; font-size:13px}
.f-stopwatch input,.f-stopwatch select,.f-stopwatch textarea { outline-offset:2px; accent-color:var(--acc)}
.f-stopwatch :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-stopwatch button:disabled { opacity:.55; cursor:default}
.f-stopwatch { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-stopwatch strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-stopwatch button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-stopwatch button:hover { filter:brightness(1.15); translate:0 -1px}
.f-stopwatch :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-stopwatch input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-stopwatch input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-stopwatch input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-stopwatch small { color:#b0b0bc}
.f-stopwatch strong { font-size:41px; font-variant-numeric:tabular-nums; font-weight:400; align-self:center}
.f-stopwatch section { justify-content:center}
.f-stopwatch button { flex:1}
.f-stopwatch button:first-child { color:#101e19; background:#abebcb}
.f-stopwatch small { display:flex; justify-content:center; gap:7px}
.f-stopwatch strong { letter-spacing:-.05em}
.f-stopwatch>div { display:flex; align-items:center; justify-content:center; gap:4px}
.f-stopwatch i { flex:1; height:7px; background:#555; border-radius:4px}
.f-stopwatch i:nth-child(5n) { height:14px}
.f-stopwatch { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-stopwatch :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-stopwatch { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-stopwatch small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-stopwatch strong { letter-spacing:-.045em; font-weight:520}
.f-stopwatch b { font-weight:550}
.f-stopwatch input { accent-color:var(--acc)}
.f-stopwatch :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-stopwatch :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-stopwatch :is(input,textarea)::placeholder { color:#898f8c}
.f-stopwatch :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-stopwatch button { border-radius:8px; box-shadow:none}
.f-stopwatch button:hover { filter:brightness(1.16)}
.f-stopwatch input[type=checkbox] { accent-color:var(--acc)}
.f-stopwatch section svg { color:var(--acc)}
.f-stopwatch>section>small { font:10.5px var(--mono)}
.f-stopwatch strong { font:33px var(--mono)}
.f-stopwatch section button:first-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-stopwatch>div i { border-radius:1px; width:3px}
.f-stopwatch>small { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-stopwatch,.f-stopwatch * { animation:none!important; transition:none!important}
}

`}</style>
      <small>
        <Timer size={16} />
        Stopwatch
      </small>
      <div>
        {Array.from({ length: 30 }, (_, i) => (
          <i
            key={i}
            style={{ background: i <= (v / 1000) % 30 ? "#a8eaca" : undefined }}
          />
        ))}
      </div>
      <strong>{(v / 1000).toFixed(2)} s</strong>
      <section>
        <button onClick={() => run(!active)}>
          {active ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            run(false);
            set(0);
          }}
        >
          Reset
        </button>
      </section>
    </div>
  );
}
