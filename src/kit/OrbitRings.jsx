"use client";
import React from "react";

export default function OrbitRings({ color = "#dabdff" } = {}) {
  return (
    <div className="f-orbit-rings">
      <style>{`
.f-orbit-rings { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-orbit-rings * { box-sizing:border-box}
 .f-orbit-rings :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-orbit-rings button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-orbit-rings button:active { scale:.96}
 .f-orbit-rings { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-orbit-rings :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-orbit-rings button:disabled { opacity:.48; cursor:default}
.f-orbit-rings { --acc:#dabdff}
.f-orbit-rings { height:200px; gap:5px; }
.f-orbit-rings i { position:absolute; animation:orbit-rings-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); width:150px; height:150px; border:1px solid; border-radius:100%; rotate:calc(var(--i)*20deg)}
@keyframes orbit-rings-motion { to { transform:scaleX(.24) rotate(90deg)}
}
.f-orbit-rings i { width:185px; height:185px; box-shadow:0 0 14px #698fff30,inset 0 0 12px #6a76ff30; filter:hue-rotate(calc(var(--i)*6deg)); rotate:calc(var(--i)*11deg); transform:scaleX(.36)}
.f-orbit-rings i:after { content:""; position:absolute; top:-3px; left:50%; width:6px; height:6px; border-radius:50%; background:#fff; box-shadow:0 0 12px currentColor}
@keyframes orbit-rings-motion { to { transform:scaleX(.96); rotate:calc(var(--i)*11deg + 164deg)}
}
.f-orbit-rings i { filter:none; border-width:1px; box-shadow:none; border-style:dashed}
.f-orbit-rings i:nth-child(2n) { border-style:solid; opacity:.55}
.f-orbit-rings i:after { background:#9ef3e2; box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-orbit-rings,.f-orbit-rings * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 7 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
