"use client";
import React from "react";

export default function SolarSystem({ color = "#e6c77b" } = {}) {
  return (
    <div className="f-solar-system">
      <style>{`
.f-solar-system { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-solar-system * { box-sizing:border-box}
 .f-solar-system :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-solar-system button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-solar-system button:active { scale:.96}
 .f-solar-system { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-solar-system :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-solar-system button:disabled { opacity:.48; cursor:default}
.f-solar-system { --acc:#e6c77b}
.f-solar-system { height:200px; gap:5px; }
.f-solar-system i { position:absolute; animation:solar-system-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); width:calc(40px + var(--i)*43px); aspect-ratio:1; border-radius:50%; border:1px solid #8885; border-top:6px solid; animation-duration:calc(1s + var(--i)*1s)!important}
@keyframes solar-system-motion { to { rotate:360deg}
}
.f-solar-system:before { content:""; width:23px; height:23px; border-radius:50%; background:radial-gradient(at 28% 30%,#fff5aa,#ff722a); box-shadow:0 0 38px #ff8125,0 0 70px #ff81255c}
.f-solar-system i { width:calc(57px + var(--i)*46px); border:1px solid #ffffff29; animation-direction:normal; animation-timing-function:linear}
.f-solar-system i:before { content:""; position:absolute; top:-5px; left:50%; border-radius:50%; width:10px; height:10px; filter:hue-rotate(calc(var(--i)*77deg)); background:radial-gradient(at 20% 15%,#fff,currentColor 41%,#482211); box-shadow:0 0 10px currentColor}
.f-solar-system i { border:1px dashed #d8b95c55}
.f-solar-system i:nth-child(2n) { border-style:solid}
.f-solar-system i:before { box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-solar-system,.f-solar-system * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 4 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
