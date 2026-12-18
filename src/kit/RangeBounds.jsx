"use client";
import React, { useState } from "react";

export default function RangeBounds({ onChange } = {}) {
  const [v, set] = useState([20, 80]);
  return (
    <div className="f-range-bounds">
      <style>{`
.f-range-bounds { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-range-bounds * { box-sizing:border-box}
 .f-range-bounds :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-range-bounds button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-range-bounds button:active { scale:.96}
 .f-range-bounds { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-range-bounds :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-range-bounds button:disabled { opacity:.48; cursor:default}
.f-range-bounds { --acc:#2fe6a7}
.f-range-bounds { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-range-bounds { flex-direction:column; align-items:stretch}
.f-range-bounds input,.f-range-bounds select,.f-range-bounds textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-range-bounds label { display:grid; gap:8px; width:100%}
.f-range-bounds { letter-spacing:-.018em; font-size:13px}
.f-range-bounds input,.f-range-bounds select,.f-range-bounds textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-range-bounds :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-range-bounds button:disabled { opacity:.55; cursor:default}
.f-range-bounds { padding:22px; gap:18px}
.f-range-bounds b { font-size:21px; font-weight:520; letter-spacing:-.04em}
.f-range-bounds section { height:18px; position:relative; display:grid; align-items:center}
.f-range-bounds section i { position:absolute; height:5px; width:100%; border-radius:8px}
.f-range-bounds input { position:absolute; appearance:none; pointer-events:none; background:none; border:none; padding:0; margin:0; height:5px}
.f-range-bounds input::-webkit-slider-thumb { appearance:none; cursor:grab; pointer-events:auto; background:#fafafa; width:17px; height:17px; border-radius:50%; box-shadow:0 1px 6px #0005}
.f-range-bounds input::-moz-range-thumb { pointer-events:auto; background:white; border-radius:50%}
.f-range-bounds { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-range-bounds :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-range-bounds { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-range-bounds small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-range-bounds strong { letter-spacing:-.045em; font-weight:520}
.f-range-bounds b { font-weight:550}
.f-range-bounds input { accent-color:var(--acc)}
.f-range-bounds b { font:20px var(--mono)}
.f-range-bounds input { accent-color:var(--acc)}
.f-range-bounds .bins { display:flex; align-items:end; gap:2px; height:48px}
.f-range-bounds .bins em { flex:1; transition:background .15s}
 @media(prefers-reduced-motion:reduce) { .f-range-bounds,.f-range-bounds * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="bins">
        {Array.from({ length: 50 }, (_, j) => (
          <em
            key={j}
            style={{
              height:
                8 +
                38 *
                  Math.pow(Math.sin(j * 0.065), 2) *
                  (0.7 + 0.3 * Math.sin(j * 7)) +
                "px",
              background:
                j * 2 >= v[0] && j * 2 <= v[1] ? "var(--acc)" : "#282828",
            }}
          />
        ))}
      </div>
      <b>
        {v[0]} – {v[1]}
      </b>
      <section>
        <i
          style={{
            background:
              "linear-gradient(90deg,#404047 " +
              v[0] +
              "%,var(--acc) " +
              v[0] +
              "% " +
              v[1] +
              "%,#404047 " +
              v[1] +
              "%)",
          }}
        />
        {v.map((x, i) => (
          <input
            type="range"
            key={i}
            aria-label={i ? "Maximum" : "Minimum"}
            value={x}
            onChange={(e) => {
              let a = [...v];
              a[i] = +e.target.value;
              a.sort((a, b) => a - b);
              set(a);
              onChange?.(a);
            }}
          />
        ))}
      </section>
    </div>
  );
}
