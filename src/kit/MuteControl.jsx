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
const VolumeX = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 9.5h3l5-4.2v13.4l-5-4.2h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1ZM15 9.5l5 5M20 9.5l-5 5" />
  </BridleIcon>
);
const Volume2 = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 9.5h3l5-4.2v13.4l-5-4.2h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1ZM15 9a4 4 0 0 1 0 6M17.8 6.3a8 8 0 0 1 0 11.4" />
  </BridleIcon>
);

export default function MuteControl({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-mute-control">
      <style>{`
.f-mute-control { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-mute-control * { box-sizing:border-box}
 .f-mute-control :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-mute-control button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-mute-control button:active { scale:.96}
 .f-mute-control { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-mute-control :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-mute-control button:disabled { opacity:.48; cursor:default}
.f-mute-control { --acc:#91dafa}
.f-mute-control button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-mute-control button:hover { border-color:#ffffff60; background:#181919}
.f-mute-control button svg { width:17px; height:17px; transition:.3s}
.f-mute-control button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-mute-control span { height:18px; display:flex; gap:2px; align-items:center}
.f-mute-control i { width:2px; height:15px; background:var(--ice); animation:mute-control-motion .65s alternate infinite}
.f-mute-control button[aria-pressed=true] { background:#16191b; color:var(--t4); border-color:var(--ln)}
.f-mute-control button[aria-pressed=true] i { animation:none; height:2px}
@keyframes mute-control-motion { to { height:4px}
}
 @media(prefers-reduced-motion:reduce) { .f-mute-control,.f-mute-control * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <VolumeX size={19} fill="currentColor" /> : <Volume2 size={19} />}
        {v ? "Muted" : "Sound on"}
        <span>
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} style={{ animationDelay: i * -0.18 + "s" }} />
          ))}
        </span>
      </button>
    </div>
  );
}
