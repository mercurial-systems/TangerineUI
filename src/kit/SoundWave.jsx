"use client";
import React from "react";

export default function SoundWave({ color = "#2fe6a7" } = {}) {
  return (
    <div className="f-sound-wave">
      <style>{`
.f-sound-wave { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-sound-wave * { box-sizing:border-box}
 .f-sound-wave :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-sound-wave button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-sound-wave button:active { scale:.96}
 .f-sound-wave { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-sound-wave :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-sound-wave button:disabled { opacity:.48; cursor:default}
.f-sound-wave { --acc:#2fe6a7}
.f-sound-wave { height:200px; gap:5px; }
.f-sound-wave i { position:absolute; animation:sound-wave-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); position:relative; width:5px; height:90px; border-radius:6px; background:currentColor}
@keyframes sound-wave-motion { to { scale:1 .08}
}
.f-sound-wave { gap:4px}
.f-sound-wave i { height:117px; filter:hue-rotate(calc(var(--i)*-3deg)); background:linear-gradient(180deg,#ffffffe6,currentColor 24%,currentColor 85%,#ffffff8c); animation-duration:.95s; animation-delay:calc(var(--i)*-.113s); box-shadow:0 0 10px #ff669530}
.f-sound-wave { gap:3px}
.f-sound-wave i { width:4px; background:currentColor; box-shadow:none; border-radius:1px}
.f-sound-wave i:nth-child(n+13) { background:#ff7789}
 @media(prefers-reduced-motion:reduce) { .f-sound-wave,.f-sound-wave * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
