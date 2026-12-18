"use client";
import React, { useState } from "react";

export default function ColorMixer({ onChange } = {}) {
  const [v, set] = useState([255, 117, 45]);
  return (
    <div className="f-color-mixer">
      <style>{`
.f-color-mixer { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-color-mixer * { box-sizing:border-box}
 .f-color-mixer :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-color-mixer button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-color-mixer button:active { scale:.96}
 .f-color-mixer { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-color-mixer :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-color-mixer button:disabled { opacity:.48; cursor:default}
.f-color-mixer { --acc:#ff995b}
.f-color-mixer { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-color-mixer { flex-direction:column; align-items:stretch}
.f-color-mixer strong { font-size:23px; letter-spacing:-.04em}
.f-color-mixer small { color:#b0b1bc}
.f-color-mixer section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-color-mixer p { margin:0}
.f-color-mixer a { color:#8ab3ff}
.f-color-mixer img { width:100%; object-fit:cover; border-radius:10px}
.f-color-mixer { letter-spacing:-.018em; font-size:13px}
.f-color-mixer input,.f-color-mixer select,.f-color-mixer textarea { outline-offset:2px; accent-color:var(--acc)}
.f-color-mixer :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-color-mixer button:disabled { opacity:.55; cursor:default}
.f-color-mixer { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-color-mixer strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-color-mixer button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-color-mixer button:hover { filter:brightness(1.15); translate:0 -1px}
.f-color-mixer :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-color-mixer input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-color-mixer input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-color-mixer input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-color-mixer small { color:#b0b0bc}
.f-color-mixer:first-child { gap:11px}
.f-color-mixer label { display:flex; gap:13px; align-items:center; font:12px monospace}
.f-color-mixer label input { width:100%}
.f-color-mixer section { height:79px!important; box-shadow:inset 0 1px 4px #ffffff5c}
.f-color-mixer b { text-align:center; font:13px monospace; color:#ccc}
.f-color-mixer label span { min-width:24px}
.f-color-mixer { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-color-mixer :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-color-mixer { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-color-mixer small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-color-mixer strong { letter-spacing:-.045em; font-weight:520}
.f-color-mixer b { font-weight:550}
.f-color-mixer input { accent-color:var(--acc)}
.f-color-mixer :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-color-mixer :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-color-mixer :is(input,textarea)::placeholder { color:#898f8c}
.f-color-mixer :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-color-mixer button { border-radius:8px; box-shadow:none}
.f-color-mixer button:hover { filter:brightness(1.16)}
.f-color-mixer input[type=checkbox] { accent-color:var(--acc)}
.f-color-mixer section svg { color:var(--acc)}
.f-color-mixer>section>small { font:10.5px var(--mono)}
.f-color-mixer>section { height:78px!important; background-image:repeating-linear-gradient(115deg,transparent 0 5px,#ffffff10 5px 6px)!important}
.f-color-mixer label { font:12px var(--mono)}
.f-color-mixer small { color:#fff}
 @media(prefers-reduced-motion:reduce) { .f-color-mixer,.f-color-mixer * { animation:none!important; transition:none!important}
}

`}</style>
      <section
        style={{
          background: "rgb(" + v.join(",") + ")",
          height: 44,
          borderRadius: 10,
        }}
      />
      {v.map((x, i) => (
        <label key={i}>
          {"RGB"[i]}
          <input
            style={{ accentColor: ["#fa8080", "#82dfaa", "#8eb2ff"][i] }}
            type="range"
            max="255"
            key={i}
            aria-label={"RGB"[i]}
            value={x}
            onChange={(e) => {
              let rgb = [...v];
              rgb[i] = +e.target.value;
              set(rgb);
              onChange?.(rgb);
            }}
          />
          <span>{x}</span>
        </label>
      ))}
      <b>rgb({v.join(", ")})</b>
    </div>
  );
}
