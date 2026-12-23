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
const MoveHorizontal = (props) => (
  <BridleIcon {...props}>
    <path d="M4.5 8H19M15 4l4 4-4 4M19.5 16H5M9 12l-4 4 4 4" />
  </BridleIcon>
);

export default function BeforeAfter({
  src = "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=540&q=85",
} = {}) {
  const [v, set] = useState(50);
  return (
    <div className="f-before-after">
      <style>{`
.f-before-after { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-before-after * { box-sizing:border-box}
 .f-before-after :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-before-after button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-before-after button:active { scale:.96}
 .f-before-after { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-before-after :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-before-after button:disabled { opacity:.48; cursor:default}
.f-before-after { --acc:#ff995b}
.f-before-after { color-scheme:dark; color:#f4f4f6; background:linear-gradient(145deg,#202023,#18181b); border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:18px; padding:18px; width:270px}
.f-before-after { flex-direction:column; align-items:stretch}
.f-before-after strong { font-size:23px; letter-spacing:-.04em}
.f-before-after small { color:#b0b1bc}
.f-before-after section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-before-after p { margin:0}
.f-before-after a { color:#8ab3ff}
.f-before-after img { width:100%; object-fit:cover; border-radius:10px}
.f-before-after section { display:grid}
.f-before-after img { height:145px; grid-area:1/1}
.f-before-after { letter-spacing:-.018em; font-size:13px}
.f-before-after input,.f-before-after select,.f-before-after textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-before-after :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-before-after button:disabled { opacity:.55; cursor:default}
.f-before-after { width:300px; padding:8px; gap:0}
.f-before-after section { position:relative}
.f-before-after img { height:193px; grid-area:1/1; object-fit:cover}
.f-before-after input { position:absolute; inset:0; margin:0; width:100%; height:100%; cursor:ew-resize; opacity:0}
.f-before-after span { position:absolute; top:0; bottom:0; border-left:2px solid #fff; display:grid; align-items:center}
.f-before-after span svg { margin-left:-16px; background:white; padding:6px; width:30px; height:30px; border-radius:50%; color:black}
.f-before-after:focus-within { outline:2px solid #bcb0fb}
.f-before-after section { border-radius:10px}
.f-before-after section:before,.f-before-after section:after { position:absolute; top:12px; padding:4px 7px; background:#070707bf; color:white; border-radius:4px; z-index:3; pointer-events:none; font:10px var(--mono)}
.f-before-after section:before { content:"A"; left:12px}
.f-before-after section:after { content:"B"; right:12px}
 @media(prefers-reduced-motion:reduce) { .f-before-after,.f-before-after * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <img alt="After" src={src} />
        <img
          alt="Before"
          src={src}
          style={{
            clipPath: "inset(0 " + (100 - v) + "% 0 0)",
            filter: "grayscale(1)",
          }}
        />
        <span style={{ left: v + "%" }}>
          <MoveHorizontal />
        </span>
      </section>
      <input
        type="range"
        aria-label="Reveal"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
    </div>
  );
}
