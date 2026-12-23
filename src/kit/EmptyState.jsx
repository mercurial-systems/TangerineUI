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
function Inbox(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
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
          d="M3 13h5l1.5 2.5h5L16 13h5v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M9.5 4.5h5a1 1 0 0 1 1 1v3.5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-3.5a1 1 0 0 1 1 -1Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M3 13l2.6-6.6A2 2 0 0 1 7.5 5h1M15.5 5h1a2 2 0 0 1 1.9 1.4L21 13" />
      </g>
      <path d="M3 13h5l1.5 2.5h5L16 13h5v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </BridleIcon>
  );
}

export default function EmptyState({
  title = "Inbox zero",
  description = "You’re all caught up.",
} = {}) {
  return (
    <div className="f-empty-state">
      <style>{`
.f-empty-state { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-empty-state * { box-sizing:border-box}
 .f-empty-state :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-empty-state button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-empty-state button:active { scale:.96}
 .f-empty-state { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-empty-state :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-empty-state button:disabled { opacity:.48; cursor:default}
.f-empty-state { --acc:#bdd4ff}
.f-empty-state { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-empty-state { flex-direction:column; align-items:stretch}
.f-empty-state { align-items:center; color:#b0b1bc}
.f-empty-state b { color:#17181b}
.f-empty-state b { color:white}
.f-empty-state { letter-spacing:-.018em; font-size:13px}
.f-empty-state input,.f-empty-state select,.f-empty-state textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-empty-state :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-empty-state button:disabled { opacity:.55; cursor:default}
.f-empty-state { background:radial-gradient(ellipse at 50% -10%,#424054,#1b1b20 70%); gap:6px; padding:35px 20px; color:#babac3}
.f-empty-state div { position:relative; height:75px; display:grid; place-items:center; isolation:isolate; margin-bottom:8px}
.f-empty-state div:before,.f-empty-state div:after { content:""; position:absolute; inset:9px 0; background:#393745; border:1px solid #ffffff26; border-radius:12px; transform:translateX(20px) rotate(16deg); z-index:-1}
.f-empty-state div:after { transform:translateX(-20px) rotate(-16deg)}
.f-empty-state svg { width:66px; height:64px; padding:16px; color:#cabaf9; background:linear-gradient(#494553,#34303f); border-radius:14px; border:1px solid #ffffff33; box-shadow:0 4px 12px #0005}
.f-empty-state b { font-size:19px; font-weight:560; letter-spacing:-.035em}
.f-empty-state { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-empty-state :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-empty-state { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-empty-state small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-empty-state strong { letter-spacing:-.045em; font-weight:520}
.f-empty-state b { font-weight:550}
.f-empty-state input { accent-color:var(--acc)}
.f-empty-state svg { color:var(--ice)}
.f-empty-state strong { font-size:21px}
.f-empty-state div { background:transparent; box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-empty-state,.f-empty-state * { animation:none!important; transition:none!important}
}

`}</style>
      <div>
        <Inbox size={30} />
      </div>
      <b>{title}</b>
      <span>{description}</span>
    </div>
  );
}
