"use client";
import React, { useState, useEffect } from "react";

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

export default function CountdownTimer({ seconds = 60, onEnd } = {}) {
  const [v, set] = useState(seconds);
  const [active, run] = useState(false);
  useEffect(() => {
    if (!active) return;
    if (v <= 0) {
      run(false);
      onEnd?.();
      return;
    }
    let id = setTimeout(() => set(v - 1), 1000);
    return () => clearTimeout(id);
  }, [active, v, onEnd]);
  useEffect(() => {
    set(seconds);
    run(false);
  }, [seconds]);
  return (
    <div className="f-countdown-timer">
      <style>{`
.f-countdown-timer { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-countdown-timer * { box-sizing:border-box}
 .f-countdown-timer :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-countdown-timer button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-countdown-timer button:active { scale:.96}
 .f-countdown-timer { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-countdown-timer :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-countdown-timer button:disabled { opacity:.48; cursor:default}
.f-countdown-timer .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-countdown-timer .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-countdown-timer { --acc:#9ee1c8}
.f-countdown-timer { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-countdown-timer section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-countdown-timer strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-countdown-timer small { font-size:12px; color:#aaaab3}
.f-countdown-timer { width:228px; text-align:center}
.f-countdown-timer strong { font-size:46px; font-weight:400; font-variant-numeric:tabular-nums}
.f-countdown-timer button { padding:10px 18px; background:#ffffff10; color:white; border-radius:30px; flex:1}
.f-countdown-timer button:first-child { background:#f9b179; color:#211209}
.f-countdown-timer { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-countdown-timer :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-countdown-timer { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-countdown-timer small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-countdown-timer strong { letter-spacing:-.045em; font-weight:520}
.f-countdown-timer b { font-weight:550}
.f-countdown-timer input { accent-color:var(--acc)}
.f-countdown-timer>section:first-of-type b,.f-countdown-timer>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-countdown-timer>section strong { font-size:29px}
.f-countdown-timer>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-countdown-timer>svg { overflow:visible}
.f-countdown-timer strong { font:38px var(--mono)}
.f-countdown-timer section button { border-radius:8px}
.f-countdown-timer section button:first-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
 @media(prefers-reduced-motion:reduce) { .f-countdown-timer,.f-countdown-timer * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>
        {String(Math.floor(v / 60)).padStart(2, "0")}:
        {String(v % 60).padStart(2, "0")}
      </strong>
      <Meter v={v / Math.max(1, seconds)} />
      <section>
        <button
          onClick={() => {
            if (v <= 0) set(seconds);
            run(!active);
          }}
        >
          {active ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            set(seconds);
            run(false);
          }}
        >
          Reset
        </button>
      </section>
    </div>
  );
}
