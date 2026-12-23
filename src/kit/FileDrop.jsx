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
const CloudUpload = (props) => (
  <BridleIcon {...props}>
    <path d="M7 19a4 4 0 0 1-.8-7.9A6 6 0 0 1 17.7 9.6 4.7 4.7 0 0 1 17 19ZM12 17.5v-6M9.5 13.8 12 11.3l2.5 2.5" />
  </BridleIcon>
);

export default function FileDrop({ onSelect } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-file-drop">
      <style>{`
.f-file-drop { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-file-drop * { box-sizing:border-box}
 .f-file-drop :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-file-drop button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-file-drop button:active { scale:.96}
 .f-file-drop { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-file-drop :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-file-drop button:disabled { opacity:.48; cursor:default}
.f-file-drop { --acc:#bdd4ff}
.f-file-drop { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-file-drop label { border:1px dashed #aaa; padding:30px; display:grid; justify-items:center; gap:10px; overflow-wrap:anywhere}
.f-file-drop input { position:absolute; inset:0; opacity:0; width:100%; cursor:pointer}
.f-file-drop { letter-spacing:-.018em; font-size:13px}
.f-file-drop input,.f-file-drop select,.f-file-drop textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-file-drop :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-file-drop button:disabled { opacity:.55; cursor:default}
.f-file-drop { padding:8px; width:298px}
.f-file-drop label { width:100%; font-size:13px; gap:14px; border:1px dashed #ffffff32; border-radius:14px; padding:36px 12px; transition:.2s; background:radial-gradient(ellipse at 50% 12%,#a395ff11,transparent 70%)}
.f-file-drop label:hover,.f-file-drop:focus-within label { border-color:#bcabff; background:#ae99ff15}
.f-file-drop svg { background:#b499ff17; color:#cbb9ff; width:47px; height:47px; padding:12px; border-radius:14px}
.f-file-drop { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-file-drop :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-file-drop { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-file-drop small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-file-drop strong { letter-spacing:-.045em; font-weight:520}
.f-file-drop b { font-weight:550}
.f-file-drop input { accent-color:var(--acc)}
.f-file-drop label { border-radius:9px; background:repeating-linear-gradient(115deg,transparent 0 5px,#ffffff10 5px 6px); border:1px dashed #ffffff44}
.f-file-drop label:hover { border-color:var(--acc)}
.f-file-drop label svg { color:var(--acc); background:#14191d; box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-file-drop,.f-file-drop * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <CloudUpload />
        {v || "Choose or drop a file"}
        <input
          type="file"
          onChange={(e) => {
            let f = e.target.files[0];
            set(f?.name);
            onSelect?.(f);
          }}
        />
      </label>
    </div>
  );
}
