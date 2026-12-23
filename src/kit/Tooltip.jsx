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
const Keyboard = (props) => (
  <BridleIcon {...props}>
    <path d="M5 6h14a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1 -2.5 2.5h-14a2.5 2.5 0 0 1 -2.5 -2.5v-7a2.5 2.5 0 0 1 2.5 -2.5Z" />
    <path d="M6 9.4h.01" strokeWidth="1.8" />
    <path d="M9 9.4h.01" strokeWidth="1.8" />
    <path d="M12 9.4h.01" strokeWidth="1.8" />
    <path d="M15 9.4h.01" strokeWidth="1.8" />
    <path d="M18 9.4h.01" strokeWidth="1.8" />
    <path d="M7.5 12.2h.01" strokeWidth="1.8" />
    <path d="M10.5 12.2h.01" strokeWidth="1.8" />
    <path d="M13.5 12.2h.01" strokeWidth="1.8" />
    <path d="M16.5 12.2h.01" strokeWidth="1.8" />
    <path d="M8.5 15h7" />
  </BridleIcon>
);

export default function Tooltip({
  label = "Shortcuts",
  hint = "Press ⌘ K to search",
} = {}) {
  const id = React.useId();
  return (
    <div className="f-tooltip">
      <style>{`
.f-tooltip { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tooltip * { box-sizing:border-box}
 .f-tooltip :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tooltip button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tooltip button:active { scale:.96}
 .f-tooltip { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tooltip :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tooltip button:disabled { opacity:.48; cursor:default}
.f-tooltip { --acc:#bdd4ff}
.f-tooltip button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-tooltip span { position:absolute; bottom:120%; opacity:0; background:#333; color:white; border-radius:8px; padding:7px; transition:.2s}
.f-tooltip button:is(:focus,:hover)+span { opacity:1}
.f-tooltip button { padding:11px 16px; gap:9px; background:#242427; border:1px solid #ffffff21; border-radius:10px}
.f-tooltip span { font-size:12px; white-space:nowrap; pointer-events:none; background:#edeef2; color:#16161c; padding:7px 12px; border-radius:8px; translate:0 5px}
.f-tooltip span:after { content:""; position:absolute; width:9px; height:9px; left:48%; bottom:-4px; rotate:45deg; background:inherit}
.f-tooltip button:is(:hover,:focus)+span { translate:0 0}
.f-tooltip { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-tooltip :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-tooltip button { background:#070809; border-color:var(--ln2); color:var(--ice); font:13px var(--mono)}
.f-tooltip span { background:#d5e8ff; color:#0b1015; font:11px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-tooltip,.f-tooltip * { animation:none!important; transition:none!important}
}

`}</style>
      <button aria-describedby={id}>
        <Keyboard size={17} />
        {label}
      </button>
      <span id={id} role="tooltip">
        {hint}
      </span>
    </div>
  );
}
