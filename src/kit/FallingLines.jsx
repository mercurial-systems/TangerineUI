"use client";
import React from "react";

export default function FallingLines({ color = "#2fe6a7" } = {}) {
  return (
    <div className="f-falling-lines">
      <style>{`
.f-falling-lines { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-falling-lines * { box-sizing:border-box}
 .f-falling-lines :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-falling-lines button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-falling-lines button:active { scale:.96}
 .f-falling-lines { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-falling-lines :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-falling-lines button:disabled { opacity:.48; cursor:default}
.f-falling-lines { --acc:#2fe6a7}
.f-falling-lines { height:200px; gap:5px; }
.f-falling-lines i { position:absolute; animation:falling-lines-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); position:relative; width:2px; height:50px; background:linear-gradient(transparent,currentColor); translate:0 -70px}
@keyframes falling-lines-motion { to { translate:0 70px; opacity:.05}
}
.f-falling-lines { gap:13px; mask-image:linear-gradient(transparent,black 20% 75%,transparent)}
.f-falling-lines i { animation-direction:normal; animation-delay:calc(var(--i)*-1.018s); animation-duration:1.65s; width:1px; height:85px}
.f-falling-lines i:after { content:""; position:absolute; bottom:0; left:-1px; background:currentColor; box-shadow:0 0 8px currentColor; width:3px; height:3px; border-radius:4px}
.f-falling-lines { background:repeating-linear-gradient(90deg,#2fe6a70a 0 1px,transparent 1px 15px)}
.f-falling-lines i { width:1px; box-shadow:none; background:linear-gradient(transparent,currentColor)}
.f-falling-lines i:after { border-radius:0; box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-falling-lines,.f-falling-lines * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 17 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
