"use client";
import React from "react";

export default function LiquidBlob({ color = "#dabdff" } = {}) {
  return (
    <div className="f-liquid-blob">
      <style>{`
.f-liquid-blob { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-liquid-blob * { box-sizing:border-box}
 .f-liquid-blob :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-liquid-blob button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-liquid-blob button:active { scale:.96}
 .f-liquid-blob { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-liquid-blob :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-liquid-blob button:disabled { opacity:.48; cursor:default}
.f-liquid-blob { --acc:#dabdff}
.f-liquid-blob { height:200px; gap:5px; }
.f-liquid-blob i { position:absolute; animation:liquid-blob-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); width:136px; height:136px; background:linear-gradient(45deg,currentColor,#c46fff); border-radius:60% 30% 40% 60%}
@keyframes liquid-blob-motion { to { rotate:180deg; border-radius:26% 70% 60% 50%}
}
.f-liquid-blob i { width:174px; height:174px; background:radial-gradient(ellipse at 25% 22%,white,transparent 18%),radial-gradient(ellipse at 77% 25%,#87ffff,transparent 49%),radial-gradient(at 34% 77%,#ffa4db,transparent 44%),radial-gradient(at 50% 50%,currentColor,#5749ff); box-shadow:inset 0 0 18px #fff7,inset -10px -8px 28px #3214ba8f,0 0 38px #9773ff44; animation-duration:4s}
.f-liquid-blob i { background:radial-gradient(ellipse at 55% 50%,#0a0a0d 20%,transparent 64%),conic-gradient(#9ef3e2,#a9b8ff,#f2a9f5,#ffd6a0,#9ef3e2); box-shadow:none; filter:none}
 @media(prefers-reduced-motion:reduce) { .f-liquid-blob,.f-liquid-blob * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 1 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
