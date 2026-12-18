"use client";
import React from "react";

export default function DNAHelix({ color = "#91dafa" } = {}) {
  return (
    <div className="f-dna-helix">
      <style>{`
.f-dna-helix { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-dna-helix * { box-sizing:border-box}
 .f-dna-helix :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-dna-helix button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-dna-helix button:active { scale:.96}
 .f-dna-helix { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-dna-helix :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-dna-helix button:disabled { opacity:.48; cursor:default}
.f-dna-helix { --acc:#91dafa}
.f-dna-helix { height:200px; gap:5px; }
.f-dna-helix i { position:absolute; animation:dna-helix-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); position:relative; width:6px; height:6px; background:currentColor; border-radius:50%; translate:0 -40px; box-shadow:0 80px #ef78bb}
@keyframes dna-helix-motion { to { translate:0 40px; box-shadow:0 -80px #ef78bb}
}
.f-dna-helix { gap:5px}
.f-dna-helix i { width:8px; height:8px; filter:drop-shadow(0 0 5px currentColor); animation-duration:1.8s}
.f-dna-helix i:before { content:""; position:absolute; top:4px; left:3px; width:1px; height:80px; background:linear-gradient(#9cdaff77,#ff9fc979); transform-origin:top; animation:dna-helix-motion-bars 1.8s ease-in-out infinite alternate; animation-delay:inherit}
@keyframes dna-helix-motion-bars { to { scale:1 -1}
}
.f-dna-helix i { width:6px; height:6px; background:currentColor; filter:none; box-shadow:0 80px #2fe6a7}
.f-dna-helix i:before { background:linear-gradient(#91dafa88,#2fe6a766)}
@keyframes dna-helix-motion { to { translate:0 40px; box-shadow:0 -80px #2fe6a7}
}
 @media(prefers-reduced-motion:reduce) { .f-dna-helix,.f-dna-helix * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
