"use client";
import React, { useState, useEffect } from "react";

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
const RotateCcw = (props) => (
  <BridleIcon {...props}>
    <path d="M16 5.07A8 8 0 0 1 14.74 19.52M18.32 21.19L14.74 19.52L16.41 15.93M8 18.93A8 8 0 0 1 9.26 4.48M5.68 2.81L9.26 4.48L7.59 8.07" />
  </BridleIcon>
);
function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

export default function StreamingResponse({
  text = "I found three themes in your interviews. Let’s start with onboarding.",
  delay = 42,
} = {}) {
  const [v, set] = useState(0);
  useEffect(() => {
    if (v >= text.length) return;
    let t = setTimeout(() => set(v + 1), delay);
    return () => clearTimeout(t);
  }, [text, delay, v]);
  return (
    <div className="f-streaming-response">
      <style>{`
.f-streaming-response { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-streaming-response * { box-sizing:border-box}
 .f-streaming-response :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-streaming-response button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-streaming-response button:active { scale:.96}
 .f-streaming-response { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-streaming-response :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-streaming-response button:disabled { opacity:.48; cursor:default}
.f-streaming-response .livedot { display:inline-flex; align-items:center; gap:7px; font:11px var(--mono); color:var(--acc)}
.f-streaming-response .livedot .dot { height:6px; width:6px; border-radius:50%; background:currentColor; animation:streaming-response-motion-dot 2s infinite}
.f-streaming-response .dot.off { color:var(--td); animation:none}
@keyframes streaming-response-motion-dot { 0% { box-shadow:0 0 0 0 currentColor}
60%,100% { box-shadow:0 0 0 6px transparent}
}
.f-streaming-response { --acc:#2fe6a7}
.f-streaming-response { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-streaming-response section,.f-streaming-response header,.f-streaming-response form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-streaming-response section b { margin-right:auto; font-weight:550}

.f-streaming-response small { color:#aaaab5; font-size:12px}

.f-streaming-response svg { width:17px; height:17px; color:var(--acc)}

.f-streaming-response button,.f-streaming-response a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-streaming-response button:hover,.f-streaming-response a:hover { background:#ffffff20}

.f-streaming-response button:disabled { opacity:.5}

.f-streaming-response button[aria-pressed=true],.f-streaming-response button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-streaming-response input,.f-streaming-response textarea,.f-streaming-response select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-streaming-response p,.f-streaming-response pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-streaming-response summary { cursor:pointer}

.f-streaming-response progress { width:100%; accent-color:#ff7941; height:9px}

.f-streaming-response article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-streaming-response input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-streaming-response { letter-spacing:-.015em}
.f-streaming-response section b { font-weight:560}
.f-streaming-response small { font-size:11.5px}
.f-streaming-response section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-streaming-response { gap:14px}
.f-streaming-response p { font-size:14px; min-height:68px; line-height:1.62}
.f-streaming-response button { align-self:flex-end}
.f-streaming-response p span { display:inline-block; background:#bfa2ff; width:6px; height:15px; vertical-align:middle; animation:streaming-response-motion 1s steps(2) infinite}
@keyframes streaming-response-motion { 50% { opacity:.3}
}
.f-streaming-response { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-streaming-response :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-streaming-response { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-streaming-response small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-streaming-response strong { letter-spacing:-.045em; font-weight:520}
.f-streaming-response b { font-weight:550}
.f-streaming-response input { accent-color:var(--acc)}
.f-streaming-response :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-streaming-response :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-streaming-response :is(input,textarea)::placeholder { color:#898f8c}
.f-streaming-response :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-streaming-response button { border-radius:8px; box-shadow:none}
.f-streaming-response button:hover { filter:brightness(1.16)}
.f-streaming-response input[type=checkbox] { accent-color:var(--acc)}
.f-streaming-response section svg { color:var(--acc)}
.f-streaming-response>section>small { font:10.5px var(--mono)}
.f-streaming-response>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-streaming-response>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-streaming-response>section:first-of-type>svg { color:var(--acc)}
.f-streaming-response p { font-size:14px; line-height:1.55}
.f-streaming-response p span { background:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-streaming-response,.f-streaming-response * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <LiveDot on={v < text.length} />
        <b>Assistant</b>
        <button onClick={() => set(0)}>
          <RotateCcw />
          Replay
        </button>
      </section>
      <p>
        {text.slice(0, v)}
        {v < text.length && <span />}
      </p>
    </div>
  );
}
