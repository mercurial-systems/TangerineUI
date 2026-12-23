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
const House = (props) => (
  <BridleIcon {...props}>
    <path d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM11 14h2a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-2a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5Z" />
  </BridleIcon>
);
const Search = (props) => (
  <BridleIcon {...props}>
    <path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0ZM15.4 15.4 20.5 20.5" />
  </BridleIcon>
);
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);
const Heart = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20.5S3.5 15.5 3.5 9.3A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 8.5 2c0 6.2-8.5 11.2-8.5 11.2Z" />
  </BridleIcon>
);
const User = (props) => (
  <BridleIcon {...props}>
    <path d="M7.8 8a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0ZM4 20.5a8 8 0 0 1 16 0Z" />
  </BridleIcon>
);

export default function FloatingDock({
  labels = ["Home", "Find", "Create", "Likes", "Account"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-floating-dock">
      <style>{`
.f-floating-dock { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-floating-dock * { box-sizing:border-box}
 .f-floating-dock :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-floating-dock button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-floating-dock button:active { scale:.96}
 .f-floating-dock { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-floating-dock :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-floating-dock button:disabled { opacity:.48; cursor:default}
.f-floating-dock { --acc:#e6c77b}
.f-floating-dock { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-floating-dock { width:auto; padding:9px; border-radius:25px}
.f-floating-dock button { padding:10px; display:grid; border-radius:16px}
.f-floating-dock button:hover { transform:translateY(-10px) scale(1.2); background:#eee}
.f-floating-dock button[aria-pressed=true] { background:#111; color:white}
.f-floating-dock { letter-spacing:-.018em; font-size:13px}
.f-floating-dock input,.f-floating-dock select,.f-floating-dock textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-floating-dock :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-floating-dock button:disabled { opacity:.55; cursor:default}
.f-floating-dock { padding:9px; gap:6px; background:linear-gradient(160deg,#39393e88,#131317aa); backdrop-filter:blur(20px)}
.f-floating-dock button[aria-pressed=true] { background:#f7f6f3; color:#141418}
.f-floating-dock button:hover { background:#44444a}
.f-floating-dock { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-floating-dock :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-floating-dock { background:#060606ed; border:1px solid #ffffff34; border-radius:14px; box-shadow:none}
.f-floating-dock button { border-radius:10px}
.f-floating-dock button[aria-pressed=true] { background:var(--acc); color:#100e08}
.f-floating-dock button:hover { translate:0 -5px}
 @media(prefers-reduced-motion:reduce) { .f-floating-dock,.f-floating-dock * { animation:none!important; transition:none!important}
}

`}</style>
      {[<House />, <Search />, <Plus />, <Heart />, <User />].map((icon, i) => (
        <button
          key={i}
          aria-label={labels[i]}
          aria-pressed={v === i}
          onClick={() => {
            set(i);
            onChange?.(i);
          }}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
