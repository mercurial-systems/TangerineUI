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
const Heart = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20.5S3.5 15.5 3.5 9.3A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 8.5 2c0 6.2-8.5 11.2-8.5 11.2Z" />
  </BridleIcon>
);

export default function HeartButton({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-heart-button">
      <style>{`
.f-heart-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-heart-button * { box-sizing:border-box}
 .f-heart-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-heart-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-heart-button button:active { scale:.96}
 .f-heart-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-heart-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-heart-button button:disabled { opacity:.48; cursor:default}
.f-heart-button { --acc:#2fe6a7}
.f-heart-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-heart-button button:hover { border-color:#ffffff60; background:#181919}
.f-heart-button button svg { width:17px; height:17px; transition:.3s}
.f-heart-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-heart-button button { border-radius:25px; color:#ff7789; background:#200f13; border-color:#ff778946}
.f-heart-button button[aria-pressed=true] { background:#ff7789; color:#1c080c}
.f-heart-button button:hover svg { scale:1.2}
 @media(prefers-reduced-motion:reduce) { .f-heart-button,.f-heart-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Heart size={19} fill="currentColor" /> : <Heart size={19} />}
        {v ? "Liked" : "Like"}
      </button>
    </div>
  );
}
