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
const Sun = (props) => (
  <BridleIcon {...props}>
    <path d="M12 2.2L14.53 5.9L18.93 5.07L18.1 9.47L21.8 12L18.1 14.53L18.93 18.93L14.53 18.1L12 21.8L9.47 18.1L5.07 18.93L5.9 14.53L2.2 12L5.9 9.47L5.07 5.07L9.47 5.9ZM7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0Z" />
  </BridleIcon>
);
const Moon = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0ZM12 3.5a8.5 8.5 0 0 1 0 17a5 8.5 0 0 0 0-17Z" />
  </BridleIcon>
);
const Monitor = (props) => (
  <BridleIcon {...props}>
    <path d="M5 3.5h14a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h-14a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5ZM6.5 6.5h11a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-11a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1ZM12 16.5v4M8.5 20.5h7" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);

export default function SurveyPoll({
  question = "Preferred theme?",
  options = ["Light", "Dark", "System"],
  onVote,
} = {}) {
  const [v, set] = useState(-1);
  return (
    <div className="f-survey-poll">
      <style>{`
.f-survey-poll { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-survey-poll * { box-sizing:border-box}
 .f-survey-poll :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-survey-poll button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-survey-poll button:active { scale:.96}
 .f-survey-poll { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-survey-poll :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-survey-poll button:disabled { opacity:.48; cursor:default}
.f-survey-poll { --acc:#ffc674}
.f-survey-poll { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-survey-poll { flex-direction:column; align-items:stretch}
.f-survey-poll strong { font-size:23px; letter-spacing:-.04em}
.f-survey-poll small { color:#b0b1bc}
.f-survey-poll section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-survey-poll p { margin:0}
.f-survey-poll a { color:#8ab3ff}
.f-survey-poll img { width:100%; object-fit:cover; border-radius:10px}
.f-survey-poll button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-survey-poll button[aria-pressed=true] { background:#285bff}
.f-survey-poll { letter-spacing:-.018em; font-size:13px}
.f-survey-poll input,.f-survey-poll select,.f-survey-poll textarea { outline-offset:2px; accent-color:var(--acc)}
.f-survey-poll :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-survey-poll button:disabled { opacity:.55; cursor:default}
.f-survey-poll { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-survey-poll strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-survey-poll button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-survey-poll button:hover { filter:brightness(1.15); translate:0 -1px}
.f-survey-poll :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-survey-poll input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-survey-poll input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-survey-poll input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-survey-poll small { color:#b0b0bc}
.f-survey-poll button { justify-content:flex-start; background:#ffffff04}
.f-survey-poll b { font-size:16px}
.f-survey-poll button[aria-pressed=true] { color:#beacff; background:#28243c; border-color:var(--acc)}
.f-survey-poll button { align-items:center; border:1px solid #fff1; padding:14px 16px}
.f-survey-poll button svg:nth-of-type(2) { margin-left:auto}
.f-survey-poll { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-survey-poll :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-survey-poll { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-survey-poll small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-survey-poll strong { letter-spacing:-.045em; font-weight:520}
.f-survey-poll b { font-weight:550}
.f-survey-poll input { accent-color:var(--acc)}
.f-survey-poll :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-survey-poll :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-survey-poll :is(input,textarea)::placeholder { color:#898f8c}
.f-survey-poll :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-survey-poll button { border-radius:8px; box-shadow:none}
.f-survey-poll button:hover { filter:brightness(1.16)}
.f-survey-poll input[type=checkbox] { accent-color:var(--acc)}
.f-survey-poll section svg { color:var(--acc)}
.f-survey-poll>section>small { font:10.5px var(--mono)}
.f-survey-poll>button { border:1px solid var(--ln); background:#101111; border-radius:8px}
.f-survey-poll>button[aria-pressed=true] { background:#0d1915; border-color:var(--acc); color:var(--acc)}
.f-survey-poll>button:hover { border-color:var(--ln3)}
.f-survey-poll>button[aria-pressed=true] { background:#201c10}
.f-survey-poll>button svg { color:var(--acc)}
.f-survey-poll>b { font-size:19px; letter-spacing:-.04em}
 @media(prefers-reduced-motion:reduce) { .f-survey-poll,.f-survey-poll * { animation:none!important; transition:none!important}
}

`}</style>
      <b>{question}</b>
      {options.map((x, i) => (
        <button
          key={x}
          aria-pressed={v === i}
          onClick={() => {
            set(i);
            onVote?.(i);
          }}
        >
          {[<Sun size={17} />, <Moon size={17} />, <Monitor size={17} />][i]}
          {x}
          {v === i && <Check size={16} />}
        </button>
      ))}
    </div>
  );
}
