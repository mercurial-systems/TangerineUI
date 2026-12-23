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
const CheckCheck = (props) => (
  <BridleIcon {...props}>
    <path d="M2 12.5l3.8 3.8L13.4 8M11 15.5l.8.8L19.6 8" />
  </BridleIcon>
);

export default function MessageBubble({
  text = "Make the interface feel warmer.",
  time = "10:34 AM",
} = {}) {
  return (
    <div className="f-message-bubble">
      <style>{`
.f-message-bubble { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-message-bubble * { box-sizing:border-box}
 .f-message-bubble :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-message-bubble button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-message-bubble button:active { scale:.96}
 .f-message-bubble { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-message-bubble :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-message-bubble button:disabled { opacity:.48; cursor:default}
.f-message-bubble { --acc:#2fe6a7}
.f-message-bubble { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-message-bubble section,.f-message-bubble header,.f-message-bubble form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-message-bubble section b { margin-right:auto; font-weight:550}

.f-message-bubble small { color:#aaaab5; font-size:12px}

.f-message-bubble svg { width:17px; height:17px; color:var(--acc)}

.f-message-bubble button,.f-message-bubble a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-message-bubble button:hover,.f-message-bubble a:hover { background:#ffffff20}

.f-message-bubble button:disabled { opacity:.5}

.f-message-bubble button[aria-pressed=true],.f-message-bubble button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-message-bubble input,.f-message-bubble textarea,.f-message-bubble select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-message-bubble p,.f-message-bubble pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-message-bubble summary { cursor:pointer}

.f-message-bubble progress { width:100%; accent-color:#ff7941; height:9px}

.f-message-bubble article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-message-bubble input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-message-bubble { width:fit-content; max-width:85%; background:#4833ae; border-radius:13px 20px 3px; gap:5px}
.f-message-bubble small { color:#ddd; text-align:right}
.f-message-bubble { letter-spacing:-.015em}
.f-message-bubble section b { font-weight:560}
.f-message-bubble small { font-size:11.5px}
.f-message-bubble section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-message-bubble { width:fit-content; background:linear-gradient(125deg,#6c59e3,#5143c5); border-radius:21px 21px 3px 21px; box-shadow:inset 0 1px #fff2,0 6px 16px #17133b42; padding:13px 17px}
.f-message-bubble small { display:flex; justify-content:end; gap:5px; align-items:center}
.f-message-bubble small svg { color:#eae4ff; width:15px}
.f-message-bubble { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-message-bubble :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-message-bubble { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-message-bubble small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-message-bubble strong { letter-spacing:-.045em; font-weight:520}
.f-message-bubble b { font-weight:550}
.f-message-bubble input { accent-color:var(--acc)}
.f-message-bubble :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-message-bubble :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-message-bubble :is(input,textarea)::placeholder { color:#898f8c}
.f-message-bubble :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-message-bubble button { border-radius:8px; box-shadow:none}
.f-message-bubble button:hover { filter:brightness(1.16)}
.f-message-bubble input[type=checkbox] { accent-color:var(--acc)}
.f-message-bubble section svg { color:var(--acc)}
.f-message-bubble>section>small { font:10.5px var(--mono)}
.f-message-bubble { background:#0e231c; border-color:#2fe6a732; border-radius:14px 14px 3px 14px; width:fit-content; padding:13px 17px; color:var(--tx)}
.f-message-bubble small { color:#82c6ac; justify-content:flex-end}
.f-message-bubble small svg { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-message-bubble,.f-message-bubble * { animation:none!important; transition:none!important}
}

`}</style>
      <p>{text}</p>
      <small>
        {time}
        <CheckCheck />
      </small>
    </div>
  );
}
