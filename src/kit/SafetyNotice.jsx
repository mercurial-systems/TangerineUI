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
const ShieldAlert = (props) => (
  <BridleIcon {...props}>
    <path d="M10.3 4a2 2 0 0 1 3.4 0l7.6 13A2 2 0 0 1 19.6 20H4.4a2 2 0 0 1-1.7-3ZM12 9v4.5M10.8 16.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  </BridleIcon>
);

export default function SafetyNotice({
  message = "A human must approve this export.",
  onReview,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-safety-notice">
      <style>{`
.f-safety-notice { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-safety-notice * { box-sizing:border-box}
 .f-safety-notice :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-safety-notice button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-safety-notice button:active { scale:.96}
 .f-safety-notice { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-safety-notice :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-safety-notice button:disabled { opacity:.48; cursor:default}
.f-safety-notice { --acc:#e6c77b}
.f-safety-notice { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-safety-notice section,.f-safety-notice header,.f-safety-notice form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-safety-notice section b { margin-right:auto; font-weight:550}

.f-safety-notice small { color:#aaaab5; font-size:12px}

.f-safety-notice svg { width:17px; height:17px; color:var(--acc)}

.f-safety-notice button,.f-safety-notice a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-safety-notice button:hover,.f-safety-notice a:hover { background:#ffffff20}

.f-safety-notice button:disabled { opacity:.5}

.f-safety-notice button[aria-pressed=true],.f-safety-notice button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-safety-notice input,.f-safety-notice textarea,.f-safety-notice select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-safety-notice p,.f-safety-notice pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-safety-notice summary { cursor:pointer}

.f-safety-notice progress { width:100%; accent-color:#ff7941; height:9px}

.f-safety-notice article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-safety-notice input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-safety-notice { letter-spacing:-.015em}
.f-safety-notice section b { font-weight:560}
.f-safety-notice small { font-size:11.5px}
.f-safety-notice section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-safety-notice { background:linear-gradient(130deg,#372719,#1c1a18); border-color:#ffbb672f}
.f-safety-notice section svg { color:#ffc783}
.f-safety-notice button { color:#ffcb83; background:#ffbb6212; border-color:#ffc98c22; align-self:flex-start}
.f-safety-notice p { color:#e1d2c3}
.f-safety-notice { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-safety-notice :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-safety-notice { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-safety-notice small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-safety-notice strong { letter-spacing:-.045em; font-weight:520}
.f-safety-notice b { font-weight:550}
.f-safety-notice input { accent-color:var(--acc)}
.f-safety-notice :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-safety-notice :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-safety-notice :is(input,textarea)::placeholder { color:#898f8c}
.f-safety-notice :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-safety-notice button { border-radius:8px; box-shadow:none}
.f-safety-notice button:hover { filter:brightness(1.16)}
.f-safety-notice input[type=checkbox] { accent-color:var(--acc)}
.f-safety-notice section svg { color:var(--acc)}
.f-safety-notice>section>small { font:10.5px var(--mono)}
.f-safety-notice>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-safety-notice>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-safety-notice>section:first-of-type>svg { color:var(--acc)}
.f-safety-notice { background:#100f0a; border:1px solid #d8b95c44}
.f-safety-notice p { line-height:1.55}
.f-safety-notice button { color:var(--acc); border:1px solid #d8b95c66; background:none}
 @media(prefers-reduced-motion:reduce) { .f-safety-notice,.f-safety-notice * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <ShieldAlert />
        <b>Review needed</b>
      </section>
      <p>{message}</p>
      <button
        onClick={() => {
          set(1);
          onReview?.();
        }}
      >
        {v ? "Review requested" : "Request review"}
      </button>
    </div>
  );
}
