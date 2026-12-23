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
function Copy(props) {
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
          d="M6 7h6l4 4v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 3h6l4 4v8.5a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      </g>
      <path d="M6 7h6l4 4v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM12 7v2.5a1.5 1.5 0 0 0 1.5 1.5H16" />
    </BridleIcon>
  );
}

export default function CopyButton({ text = "npm create vite@latest" } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-copy-button">
      <style>{`
.f-copy-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-copy-button * { box-sizing:border-box}
 .f-copy-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-copy-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-copy-button button:active { scale:.96}
 .f-copy-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-copy-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-copy-button button:disabled { opacity:.48; cursor:default}
.f-copy-button { --acc:#bdd4ff}
.f-copy-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-copy-button button:hover { border-color:#ffffff60; background:#181919}
.f-copy-button button svg { width:17px; height:17px; transition:.3s}
.f-copy-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-copy-button button svg { box-sizing:content-box; padding-right:11px; border-right:1px solid var(--ln3)}
.f-copy-button button { font:12px var(--mono)}
.f-copy-button button:hover svg { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-copy-button,.f-copy-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set(1);
          } catch {
            set(2);
          }
          setTimeout(() => set(0), 1500);
        }}
      >
        {v ? <Check /> : <Copy size={18} />}
        {v === 2 ? "Retry copy" : v ? "Copied" : "Copy code"}
      </button>
    </div>
  );
}
