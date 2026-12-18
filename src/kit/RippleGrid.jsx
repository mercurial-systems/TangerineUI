"use client";
import React from "react";

export default function RippleGrid({ color = "#b7a3ff" } = {}) {
  return (
    <div className="f-ripple-grid">
      <style>{`
.f-ripple-grid { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-ripple-grid * { box-sizing:border-box}
 .f-ripple-grid :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-ripple-grid button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-ripple-grid button:active { scale:.96}
 .f-ripple-grid { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-ripple-grid :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-ripple-grid button:disabled { opacity:.48; cursor:default}
.f-ripple-grid { --acc:#b7a3ff}
.f-ripple-grid { height:200px; gap:5px; display:grid; grid-template-columns:repeat(6,auto); align-content:center; }
.f-ripple-grid i { position:absolute; animation:ripple-grid-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); position:relative; width:16px; height:16px; background:currentColor; border-radius:4px}
@keyframes ripple-grid-motion { to { scale:.35; opacity:.2; rotate:45deg}
}
.f-ripple-grid { rotate:-10deg; gap:7px}
.f-ripple-grid i { width:22px; height:22px; border-radius:7px; filter:hue-rotate(calc(var(--i)*-3deg)); background:linear-gradient(135deg,#fff5,transparent 60%),currentColor; animation-duration:1.9s; box-shadow:0 0 14px #885aff38}
.f-ripple-grid { gap:7px; transform:perspective(330px) rotateX(42deg) rotateZ(-25deg)}
.f-ripple-grid i { border-radius:2px; filter:none; box-shadow:0 3px #473f60; background:currentColor}
.f-ripple-grid i:nth-child(3n) { background:#9ef3e2}
 @media(prefers-reduced-motion:reduce) { .f-ripple-grid,.f-ripple-grid * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 36 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
