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
function PartyPopper(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}2`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M18.5 2.3Q19.12 3.88 20.7 4.5Q19.12 5.12 18.5 6.7Q17.88 5.12 16.3 4.5Q17.88 3.88 18.5 2.3Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}3`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M18.5 2.3Q19.12 3.88 20.7 4.5Q19.12 5.12 18.5 6.7Q17.88 5.12 16.3 4.5Q17.88 3.88 18.5 2.3Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M3.5 20.5 8 9l7 7ZM6.2 14.3l3.5 3.5" />
      <g mask={`url(#${id}2)`}>
        <path d="M14 11c1.5-1.5 3-1 4.5-2.5M11 3.5c.5 1.5-.5 2 0 3.5" />
      </g>
      <g mask={`url(#${id}3)`}>
        <path d="M14.5 5h.01" strokeWidth="2" />
      </g>
      <path d="M20 13h.01" strokeWidth="2" />
      <path d="M18.5 2.3Q19.12 3.88 20.7 4.5Q19.12 5.12 18.5 6.7Q17.88 5.12 16.3 4.5Q17.88 3.88 18.5 2.3Z" />
    </BridleIcon>
  );
}

export default function ConfettiBurst({ onClick } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-confetti-burst">
      <style>{`
.f-confetti-burst { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-confetti-burst * { box-sizing:border-box}
 .f-confetti-burst :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-confetti-burst button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-confetti-burst button:active { scale:.96}
 .f-confetti-burst { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-confetti-burst :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-confetti-burst button:disabled { opacity:.48; cursor:default}
.f-confetti-burst { --acc:#ff995b}
.f-confetti-burst button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-confetti-burst button:hover { border-color:#ffffff60; background:#181919}
.f-confetti-burst button svg { width:17px; height:17px; transition:.3s}
.f-confetti-burst button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-confetti-burst button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-confetti-burst i { position:absolute; width:7px; height:10px; pointer-events:none; animation:confetti-burst-motion .9s ease-out forwards; opacity:0}
@keyframes confetti-burst-motion { from { opacity:1}
to { transform:translate(var(--x),var(--y)) rotate(300deg); opacity:0}
}
.f-confetti-burst button { font-size:15px; font-weight:550; padding:14px 23px; gap:10px; letter-spacing:-.025em}
.f-confetti-burst button:focus-visible { outline:2px solid #c4afff; outline-offset:5px}
.f-confetti-burst svg { width:19px; height:19px}
.f-confetti-burst button { background:linear-gradient(110deg,#ffcf73,#ffe7b8); color:#442510; border-radius:40px; box-shadow:0 0 24px #ffb73d27; font-weight:630}
.f-confetti-burst button { background:var(--acc); border-radius:10px; color:#140a03; box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-confetti-burst,.f-confetti-burst * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        onClick={() => {
          set(v + 1);
          onClick?.();
        }}
      >
        Celebrate <PartyPopper size={18} />
      </button>
      {!!v &&
        Array.from({ length: 30 }, (_, i) => (
          <i
            key={v + "-" + i}
            style={{
              "--x": Math.sin(i * 41) * 128 + "px",
              "--y": Math.cos(i * 38) * 105 + "px",
              background: "hsl(" + i * 37 + " 90% 60%)",
            }}
          />
        ))}
    </div>
  );
}
