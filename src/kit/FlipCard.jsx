"use client";
import React, { useState } from "react";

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
const Rotate3D = (props) => (
  <BridleIcon {...props}>
    <path d="M6.37 8.25L12 11.5L12 18L6.37 14.75ZM17.63 8.25L12 11.5L12 18L17.63 14.75ZM12 5L17.63 8.25L12 11.5L6.37 8.25ZM3.5 14.5c0 2.2 3.8 4 8.5 4s8.5-1.8 8.5-4" />
  </BridleIcon>
);

export default function FlipCard({
  front = "What is JSX?",
  back = "JavaScript syntax for markup.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-flip-card">
      <style>{`
.f-flip-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-flip-card * { box-sizing:border-box}
 .f-flip-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-flip-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-flip-card button:active { scale:.96}
 .f-flip-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-flip-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-flip-card button:disabled { opacity:.48; cursor:default}
.f-flip-card { --acc:#ffc674}
.f-flip-card { color-scheme:dark; color:#f4f4f6; background:linear-gradient(145deg,#202023,#18181b); border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:18px; padding:18px; width:270px}
.f-flip-card button { height:120px; width:100%; font-size:21px}
.f-flip-card:has(button:active) { transform:rotateY(70deg)}
.f-flip-card { transition:.24s}
.f-flip-card { letter-spacing:-.018em; font-size:13px}
.f-flip-card input,.f-flip-card select,.f-flip-card textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-flip-card :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-flip-card button:disabled { opacity:.55; cursor:default}
.f-flip-card { background:linear-gradient(135deg,#34354b,#19192a); box-shadow:0 10px #262637,0 11px #ffffff33,0 20px #1e1d28,0 21px #ffffff19; margin-bottom:20px}
.f-flip-card button { font:italic 23px/1.3 Georgia; height:155px; display:flex; flex-direction:column; justify-content:space-between; align-items:center}
.f-flip-card small { font:11px system-ui; letter-spacing:.1em; color:#c0bee0; text-transform:uppercase}
.f-flip-card { background:#0c0d0c; padding:0; border-radius:10px; box-shadow:none}
.f-flip-card button { padding:20px; border-radius:10px; background:#0c0d0c; border:1px solid #ffffff29; color:var(--tx); box-shadow:0 6px #20201e,0 7px #ffffff30; font-size:22px}
.f-flip-card button small,.f-flip-card button svg { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-flip-card,.f-flip-card * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={() => set(!v)}>
        <small>{v ? "Answer" : "Question"}</small>
        {v ? back : front}
        <Rotate3D size={18} />
      </button>
    </div>
  );
}
