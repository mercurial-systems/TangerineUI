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
function Boxes(props) {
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
          d="M12.34 12.6L16.5 15L16.5 19.8L12.34 17.4ZM20.66 12.6L16.5 15L16.5 19.8L20.66 17.4ZM16.5 10.2L20.66 12.6L16.5 15L12.34 12.6Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M3.34 6.6L7.5 9L7.5 13.8L3.34 11.4ZM11.66 6.6L7.5 9L7.5 13.8L11.66 11.4ZM7.5 4.2L11.66 6.6L7.5 9L3.34 6.6Z" />
      </g>
      <path d="M12.34 12.6L16.5 15L16.5 19.8L12.34 17.4ZM20.66 12.6L16.5 15L16.5 19.8L20.66 17.4ZM16.5 10.2L20.66 12.6L16.5 15L12.34 12.6ZM11.2 12.6l1.6 .9" />
    </BridleIcon>
  );
}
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
const Rocket = (props) => (
  <BridleIcon {...props}>
    <path d="M7 12.5 4 15.5V19l3-2.5ZM17 12.5l3 3V19l-3-2.5ZM10 17c0 2 1 3.5 2 4.5 1-1 2-2.5 2-4.5ZM12 2.5c3.5 2.2 5 5.8 5 9.5v4.5H7V12c0-3.7 1.5-7.3 5-9.5ZM10 9.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function OnboardingFlow({
  steps = ["Create a workspace", "Invite your team", "Start a project"],
  onFinish,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-onboarding-flow">
      <style>{`
.f-onboarding-flow { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-onboarding-flow * { box-sizing:border-box}
 .f-onboarding-flow :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-onboarding-flow button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-onboarding-flow button:active { scale:.96}
 .f-onboarding-flow { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-onboarding-flow :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-onboarding-flow button:disabled { opacity:.48; cursor:default}
.f-onboarding-flow .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-onboarding-flow .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-onboarding-flow { --acc:#b7a3ff}
.f-onboarding-flow { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-onboarding-flow { flex-direction:column; align-items:stretch}
.f-onboarding-flow strong { font-size:23px; letter-spacing:-.04em}
.f-onboarding-flow small { color:#b0b1bc}
.f-onboarding-flow section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-onboarding-flow p { margin:0}
.f-onboarding-flow a { color:#8ab3ff}
.f-onboarding-flow img { width:100%; object-fit:cover; border-radius:10px}
.f-onboarding-flow button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-onboarding-flow { letter-spacing:-.018em; font-size:13px}
.f-onboarding-flow input,.f-onboarding-flow select,.f-onboarding-flow textarea { outline-offset:2px; accent-color:var(--acc)}
.f-onboarding-flow :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-onboarding-flow button:disabled { opacity:.55; cursor:default}
.f-onboarding-flow { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-onboarding-flow strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-onboarding-flow button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-onboarding-flow button:hover { filter:brightness(1.15); translate:0 -1px}
.f-onboarding-flow :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-onboarding-flow input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-onboarding-flow input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-onboarding-flow input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-onboarding-flow small { color:#b0b0bc}
.f-onboarding-flow { background:radial-gradient(at 90% -40%,#326252,transparent 75%),#171b1a}
.f-onboarding-flow progress { width:100%; accent-color:#96e4bd}
.f-onboarding-flow button { background:#ace2c8; color:#10221d}
.f-onboarding-flow>svg { width:44px; height:44px; color:#a1e7c4; padding:9px; border-radius:13px; background:#8ce9bb14; border:1px solid #ffffff14}
.f-onboarding-flow progress { appearance:none; border:0; height:5px}
.f-onboarding-flow progress::-webkit-progress-bar { background:#ffffff17; border-radius:5px}
.f-onboarding-flow progress::-webkit-progress-value { background:#a6edca; border-radius:5px; transition:width .3s}
.f-onboarding-flow { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-onboarding-flow :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-onboarding-flow { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-onboarding-flow small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-onboarding-flow strong { letter-spacing:-.045em; font-weight:520}
.f-onboarding-flow b { font-weight:550}
.f-onboarding-flow input { accent-color:var(--acc)}
.f-onboarding-flow :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-onboarding-flow :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-onboarding-flow :is(input,textarea)::placeholder { color:#898f8c}
.f-onboarding-flow :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-onboarding-flow button { border-radius:8px; box-shadow:none}
.f-onboarding-flow button:hover { filter:brightness(1.16)}
.f-onboarding-flow input[type=checkbox] { accent-color:var(--acc)}
.f-onboarding-flow section svg { color:var(--acc)}
.f-onboarding-flow>section>small { font:10.5px var(--mono)}
.f-onboarding-flow>button:last-of-type,.f-onboarding-flow form button[type=submit] { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-onboarding-flow>svg { color:var(--acc); background:#1b1625; border-radius:8px; box-shadow:none}
.f-onboarding-flow strong { font-size:23px}
 @media(prefers-reduced-motion:reduce) { .f-onboarding-flow,.f-onboarding-flow * { animation:none!important; transition:none!important}
}

`}</style>
      {[<Boxes />, <Users />, <Rocket />][v] || <Check />}
      <small>
        Step {v + 1} of {steps.length}
      </small>
      <strong>{steps[v]}</strong>
      <Meter v={(v + 1) / steps.length} />
      <button
        onClick={() => {
          if (v === steps.length - 1) onFinish?.();
          set((v + 1) % steps.length);
        }}
      >
        {v === steps.length - 1 ? "Finish" : "Next"}
      </button>
    </div>
  );
}
