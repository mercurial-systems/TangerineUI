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
const Minus = (props) => (
  <BridleIcon {...props}>
    <path d="M5 12h14" />
  </BridleIcon>
);
function Users(props) {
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
          d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M13 8.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M13.5 15.2A5.5 5.5 0 0 1 21.5 19.6V20H16Z" />
      </g>
      <path d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z" />
    </BridleIcon>
  );
}
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);

export default function SplitBill({ amount = 90 } = {}) {
  const [v, set] = useState(3);
  return (
    <div className="f-split-bill">
      <style>{`
.f-split-bill { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-split-bill * { box-sizing:border-box}
 .f-split-bill :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-split-bill button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-split-bill button:active { scale:.96}
 .f-split-bill { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-split-bill :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-split-bill button:disabled { opacity:.48; cursor:default}
.f-split-bill { --acc:#96bfff}
.f-split-bill { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-split-bill { flex-direction:column; align-items:stretch}
.f-split-bill strong { font-size:23px; letter-spacing:-.04em}
.f-split-bill small { color:#b0b1bc}
.f-split-bill section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-split-bill p { margin:0}
.f-split-bill a { color:#8ab3ff}
.f-split-bill img { width:100%; object-fit:cover; border-radius:10px}
.f-split-bill input,.f-split-bill select,.f-split-bill textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-split-bill label { display:grid; gap:8px; width:100%}
.f-split-bill { letter-spacing:-.018em; font-size:13px}
.f-split-bill input,.f-split-bill select,.f-split-bill textarea { outline-offset:2px; accent-color:var(--acc)}
.f-split-bill :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-split-bill button:disabled { opacity:.55; cursor:default}
.f-split-bill { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-split-bill strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-split-bill button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-split-bill button:hover { filter:brightness(1.15); translate:0 -1px}
.f-split-bill :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-split-bill input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-split-bill input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-split-bill input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-split-bill small { color:#b0b0bc}
.f-split-bill { background:linear-gradient(145deg,#2b2539,#18171b)}
.f-split-bill strong { font-size:28px; color:#e3d4ff}
.f-split-bill button { width:40px; aspect-ratio:1; border-radius:50%; background:#ffffff09}
.f-split-bill section b { font-size:19px; font-weight:550}
.f-split-bill small { display:flex; align-items:center; gap:6px}
.f-split-bill { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-split-bill :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-split-bill { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-split-bill small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-split-bill strong { letter-spacing:-.045em; font-weight:520}
.f-split-bill b { font-weight:550}
.f-split-bill input { accent-color:var(--acc)}
.f-split-bill :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-split-bill :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-split-bill :is(input,textarea)::placeholder { color:#898f8c}
.f-split-bill :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-split-bill button { border-radius:8px; box-shadow:none}
.f-split-bill button:hover { filter:brightness(1.16)}
.f-split-bill input[type=checkbox] { accent-color:var(--acc)}
.f-split-bill section svg { color:var(--acc)}
.f-split-bill>section>small { font:10.5px var(--mono)}
.f-split-bill>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-split-bill>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-split-bill>section:first-of-type>svg { color:var(--acc)}
.f-split-bill section button { border-radius:9px; background:#101419; border:1px solid var(--ln2); color:var(--acc)}
.f-split-bill strong { font-size:26px; color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-split-bill,.f-split-bill * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <b>Split the bill</b>
        <b>${Number(amount).toFixed(2)}</b>
      </section>
      <section>
        <button
          aria-label="Remove person"
          disabled={v <= 1}
          onClick={() => set(v - 1)}
        >
          <Minus size={17} />
        </button>
        <small>
          <Users size={16} />
          {v} {v === 1 ? "person" : "people"}
        </small>
        <button aria-label="Add person" onClick={() => set(v + 1)}>
          <Plus size={17} />
        </button>
      </section>
      <strong>${(amount / Math.max(1, v)).toFixed(2)} each</strong>
    </div>
  );
}
