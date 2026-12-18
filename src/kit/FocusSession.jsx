"use client";
import React, { useState, useEffect } from "react";
import { Headphones, RotateCcw, Pause, Play } from "lucide-react";
function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

export default function FocusSession({
  label = "Deep work",
  minutes = 25,
  onEnd,
} = {}) {
  const [v, set] = useState(minutes * 60),
    [active, go] = useState(false);
  useEffect(() => {
    go(false);
    set(minutes * 60);
  }, [minutes]);
  useEffect(() => {
    if (!active) return;
    if (v <= 0) {
      go(false);
      onEnd?.();
      return;
    }
    let id = setTimeout(() => set(v - 1), 1000);
    return () => clearTimeout(id);
  }, [active, v]);
  return (
    <div className="f-focus-session">
      <style>{`
.f-focus-session { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-focus-session * { box-sizing:border-box}
 .f-focus-session :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-focus-session button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-focus-session button:active { scale:.96}
 .f-focus-session { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-focus-session :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-focus-session button:disabled { opacity:.48; cursor:default}
.f-focus-session .livedot { display:inline-flex; align-items:center; gap:7px; font:11px var(--mono); color:var(--acc)}
.f-focus-session .livedot .dot { height:6px; width:6px; border-radius:50%; background:currentColor; animation:focus-session-motion-dot 2s infinite}
.f-focus-session .dot.off { color:var(--td); animation:none}
@keyframes focus-session-motion-dot { 0% { box-shadow:0 0 0 0 currentColor}
60%,100% { box-shadow:0 0 0 6px transparent}
}
.f-focus-session { --acc:#e6c77b}
.f-focus-session { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-focus-session section { display:flex; align-items:center; gap:10px}
.f-focus-session section b { margin-right:auto; font-weight:560}
.f-focus-session small { font-size:12px; color:#a09fa6}
.f-focus-session strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-focus-session button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-focus-session button:hover { background:#ffffff17; color:white}
.f-focus-session svg { width:16px; height:16px}
.f-focus-session button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-focus-session em { font:inherit; color:inherit}
.f-focus-session { background:radial-gradient(ellipse at 50% 32%,#323045,#18171e 75%)}
.f-focus-session div { display:grid; place-items:center; align-self:center; width:154px; height:154px; border-radius:50%; background:radial-gradient(circle,#1b1924 65%,transparent 66%),conic-gradient(#666273 var(--turn),#b9a9ff 0); box-shadow:0 0 42px #a58dff1a}
.f-focus-session section:last-child { justify-content:center}
.f-focus-session button:last-child { background:#c8baff; color:#201a32}
.f-focus-session { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-focus-session :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-focus-session { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-focus-session small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-focus-session strong { letter-spacing:-.045em; font-weight:520}
.f-focus-session b { font-weight:550}
.f-focus-session input { accent-color:var(--acc)}
.f-focus-session :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-focus-session :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-focus-session :is(input,textarea)::placeholder { color:#898f8c}
.f-focus-session :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-focus-session button { border-radius:8px; box-shadow:none}
.f-focus-session button:hover { filter:brightness(1.16)}
.f-focus-session input[type=checkbox] { accent-color:var(--acc)}
.f-focus-session section svg { color:var(--acc)}
.f-focus-session>section>small { font:10.5px var(--mono)}
.f-focus-session>div { background:radial-gradient(circle,#0b0a08 65%,transparent 66%),conic-gradient(#29261d var(--turn),var(--acc) 0); box-shadow:none}
.f-focus-session>div { outline:1px dashed #d8b95c55; outline-offset:6px}
.f-focus-session strong { font:30px var(--mono)}
.f-focus-session section button:last-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
 @media(prefers-reduced-motion:reduce) { .f-focus-session,.f-focus-session * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Headphones />
        <b>{label}</b>
        <LiveDot on={active} label={active ? "In session" : "Ready"} />
      </section>
      <div
        style={{ "--turn": (1 - v / Math.max(1, minutes * 60)) * 360 + "deg" }}
      >
        <strong>
          {String(Math.floor(v / 60)).padStart(2, "0")}:
          {String(v % 60).padStart(2, "0")}
        </strong>
      </div>
      <section>
        <button
          aria-label="Reset"
          onClick={() => {
            go(false);
            set(minutes * 60);
          }}
        >
          <RotateCcw />
        </button>
        <button
          onClick={() => {
            if (!v) set(minutes * 60);
            go(!active);
          }}
        >
          {active ? <Pause /> : <Play />}
          {active ? "Pause" : "Start focus"}
        </button>
      </section>
    </div>
  );
}
