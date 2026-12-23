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
const Volume2 = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 9.5h3l5-4.2v13.4l-5-4.2h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1ZM15 9a4 4 0 0 1 0 6M17.8 6.3a8 8 0 0 1 0 11.4" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function VolumeSlider({
  label = "Volume",
  onValue,
  inputProps,
} = {}) {
  const [v, set] = useState(60);
  function onChange(e) {
    set(e.target.value);
    onValue?.(Number(e.target.value));
  }
  return (
    <div className="f-volume-slider">
      <style>{`
.f-volume-slider { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-volume-slider * { box-sizing:border-box}
 .f-volume-slider :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-volume-slider button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-volume-slider button:active { scale:.96}
 .f-volume-slider { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-volume-slider :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-volume-slider button:disabled { opacity:.48; cursor:default}
.f-volume-slider .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-volume-slider .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-volume-slider { --acc:#91dafa}
.f-volume-slider { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-volume-slider small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-volume-slider strong { letter-spacing:-.045em; font-weight:520}
.f-volume-slider b { font-weight:550}
.f-volume-slider input { accent-color:var(--acc)}
.f-volume-slider :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-volume-slider :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-volume-slider :is(input,textarea)::placeholder { color:#898f8c}
.f-volume-slider :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-volume-slider { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-volume-slider label { display:grid; gap:13px; min-width:0}
.f-volume-slider label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-volume-slider input { width:100%; padding:11px; font-size:14px}
.f-volume-slider svg { color:var(--acc)}
.f-volume-slider { position:relative}
.f-volume-slider b { position:absolute; right:19px; top:18px; color:var(--ice); font:13px var(--mono)}
.f-volume-slider input { padding:0; margin:0}
.f-volume-slider .meter { height:18px; border-radius:0; mask:repeating-linear-gradient(90deg,#000 0 3px,transparent 3px 6px)}
 @media(prefers-reduced-motion:reduce) { .f-volume-slider,.f-volume-slider * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <Volume2 size={16} />
          {label}
        </span>
        <input
          type="range"
          defaultValue="60"
          onChange={onChange}
          {...inputProps}
        />
      </label>
      <b>{v}%</b>
      <Meter v={v / 100} />
    </div>
  );
}
