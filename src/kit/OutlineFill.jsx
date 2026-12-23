"use client";
import React from "react";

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
const Send = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 10.5 20.5 3.5 15 20.5l-3.8-6.7ZM20.5 3.5 11.2 13.8 3.5 10.5Z" />
  </BridleIcon>
);

export default function OutlineFill({ label = "Send", onClick } = {}) {
  return (
    <div className="f-outline-fill">
      <style>{`
.f-outline-fill { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-outline-fill * { box-sizing:border-box}
 .f-outline-fill :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-outline-fill button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-outline-fill button:active { scale:.96}
 .f-outline-fill { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-outline-fill :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-outline-fill button:disabled { opacity:.48; cursor:default}
.f-outline-fill { --acc:#ffc674}
.f-outline-fill button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-outline-fill button:hover { border-color:#ffffff60; background:#181919}
.f-outline-fill button svg { width:17px; height:17px; transition:.3s}
.f-outline-fill button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-outline-fill button { background:linear-gradient(var(--acc),var(--acc)) no-repeat left bottom/100% 0; color:var(--acc); border-color:#ffc67499; transition:.3s}
.f-outline-fill button:hover { background-size:100% 100%; color:#090909}
 @media(prefers-reduced-motion:reduce) { .f-outline-fill,.f-outline-fill * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        {label}
        <Send size={18} />
      </button>
    </div>
  );
}
