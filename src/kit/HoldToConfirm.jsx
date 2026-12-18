"use client";
import React, { useState, useEffect, useRef } from "react";
import { Check, Fingerprint } from "lucide-react";

export default function HoldToConfirm({ onConfirm } = {}) {
  const [v, set] = useState(0);
  const timer = useRef();
  function start() {
    set(1);
    timer.current = setTimeout(() => {
      set(2);
      onConfirm?.();
    }, 900);
  }
  function stop() {
    clearTimeout(timer.current);
    set((x) => (x === 2 ? 2 : 0));
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="f-hold-to-confirm">
      <style>{`
.f-hold-to-confirm { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-hold-to-confirm * { box-sizing:border-box}
 .f-hold-to-confirm :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-hold-to-confirm button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-hold-to-confirm button:active { scale:.96}
 .f-hold-to-confirm { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-hold-to-confirm :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-hold-to-confirm button:disabled { opacity:.48; cursor:default}
.f-hold-to-confirm { --acc:#2fe6a7}
.f-hold-to-confirm button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-hold-to-confirm button:hover { border-color:#ffffff60; background:#181919}
.f-hold-to-confirm button svg { width:17px; height:17px; transition:.3s}
.f-hold-to-confirm button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-hold-to-confirm button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-hold-to-confirm button { user-select:none; touch-action:none}
.f-hold-to-confirm button { font-size:15px; font-weight:550; padding:14px 23px; gap:10px; letter-spacing:-.025em}
.f-hold-to-confirm button:focus-visible { outline:2px solid #c4afff; outline-offset:5px}
.f-hold-to-confirm svg { width:19px; height:19px}
.f-hold-to-confirm button { background:#311c21!important; color:#ff9eaa; border:1px solid #ee748044; position:relative; overflow:hidden; isolation:isolate; min-width:190px; justify-content:center}
.f-hold-to-confirm button:before { content:""; position:absolute; inset:0; background:#ad304c; transform:scaleX(0); transform-origin:left; z-index:-1}
.f-hold-to-confirm button[data-step="1"]:before { transform:scaleX(1); transition:transform .9s linear}
.f-hold-to-confirm button[data-step="1"] { color:white}
.f-hold-to-confirm button[data-step="2"] { background:#164632!important; color:#a2f6cd}
.f-hold-to-confirm button[data-step="0"] { background:#150b0b!important; border:1px solid #ff7a7a70; border-radius:10px}
.f-hold-to-confirm button { box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-hold-to-confirm,.f-hold-to-confirm * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        data-step={v}
        onPointerDown={start}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onPointerUp={stop}
        onKeyDown={(e) => {
          if (!e.repeat && e.key === " ") start();
        }}
        onKeyUp={stop}
        style={{ background: v === 2 ? "#129865" : "#e34646" }}
      >
        {v === 2 ? <Check /> : <Fingerprint />}
        {v === 2 ? "Confirmed" : v ? "Keep holding…" : "Hold to confirm"}
      </button>
    </div>
  );
}
