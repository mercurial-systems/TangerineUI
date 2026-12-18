"use client";
import React, { useState } from "react";

export default function ActivityChart({
  data = [78, 45, 55, 67, 93, 46, 58, 75, 92, 43, 60, 70],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-activity-chart">
      <style>{`
.f-activity-chart { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-activity-chart * { box-sizing:border-box}
 .f-activity-chart :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-activity-chart button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-activity-chart button:active { scale:.96}
 .f-activity-chart { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-activity-chart :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-activity-chart button:disabled { opacity:.48; cursor:default}
.f-activity-chart { --acc:#ff793e}
.f-activity-chart { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-activity-chart { flex-direction:column; align-items:stretch}
.f-activity-chart strong { font-size:23px}
.f-activity-chart section { display:flex; gap:6px; align-items:end; height:86px}
.f-activity-chart button { flex:1; border-radius:5px}
.f-activity-chart { letter-spacing:-.018em; font-size:13px}
.f-activity-chart input,.f-activity-chart select,.f-activity-chart textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-activity-chart :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-activity-chart button:disabled { opacity:.55; cursor:default}
.f-activity-chart button { opacity:.83}
.f-activity-chart button:hover { opacity:1; transform:translateY(-2px)}
.f-activity-chart strong { font-weight:520; letter-spacing:-.04em}
.f-activity-chart { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-activity-chart :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-activity-chart { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-activity-chart small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-activity-chart strong { letter-spacing:-.045em; font-weight:520}
.f-activity-chart b { font-weight:550}
.f-activity-chart input { accent-color:var(--acc)}
.f-activity-chart>section:first-of-type b,.f-activity-chart>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-activity-chart>section strong { font-size:29px}
.f-activity-chart>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-activity-chart>svg { overflow:visible}
.f-activity-chart section { gap:4px}
.f-activity-chart section button { border-radius:1px; transition:.25s}
.f-activity-chart section button:hover { filter:brightness(1.6)}
 @media(prefers-reduced-motion:reduce) { .f-activity-chart,.f-activity-chart * { animation:none!important; transition:none!important}
}

`}</style>
      <small>Weekly activity / {v + 1}</small>
      <strong>{data[v]} minutes</strong>
      <section>
        {data.map((x, i) => (
          <button
            key={i}
            aria-label={x + " minutes"}
            onClick={() => set(i)}
            style={{
              height: (x / Math.max(...data)) * 100 + "%",
              background: v === i ? "var(--heat)" : "#45443f",
            }}
          />
        ))}
      </section>
    </div>
  );
}
