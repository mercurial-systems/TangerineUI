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
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
function Sparkles(props) {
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
          d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 5.5Q12.1 10.9 17.5 13Q12.1 15.1 10 20.5Q7.9 15.1 2.5 13Q7.9 10.9 10 5.5Z" />
      </g>
      <path d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z" />
    </BridleIcon>
  );
}

export default function ShimmerButton({ label = "Generate", onClick } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-shimmer-button">
      <style>{`
.f-shimmer-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-shimmer-button * { box-sizing:border-box}
 .f-shimmer-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-shimmer-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-shimmer-button button:active { scale:.96}
 .f-shimmer-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-shimmer-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-shimmer-button button:disabled { opacity:.48; cursor:default}
.f-shimmer-button { --acc:#2fe6a7}
.f-shimmer-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-shimmer-button button:hover { border-color:#ffffff60; background:#181919}
.f-shimmer-button button svg { width:17px; height:17px; transition:.3s}
.f-shimmer-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-shimmer-button button { position:relative; overflow:hidden; background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-shimmer-button button:after { content:""; position:absolute; inset:-100% auto -100% -50%; width:30%; background:linear-gradient(90deg,transparent,#fff9,transparent); rotate:26deg; animation:shimmer-button-motion 3s ease infinite}
.f-shimmer-button svg { fill:currentColor}
@keyframes shimmer-button-motion { 60%,100% { left:120%}
}
 @media(prefers-reduced-motion:reduce) { .f-shimmer-button,.f-shimmer-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        onClick={() => {
          onClick?.();
          set(1);
          setTimeout(() => set(0), 1600);
        }}
      >
        {v ? <Check size={18} /> : <Sparkles size={18} fill="white" />}
        {v ? "Done" : label}
      </button>
    </div>
  );
}
