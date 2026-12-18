"use client";
import React from "react";

export default function StackedPlanes({ color = "#91dafa" } = {}) {
  return (
    <div className="f-stacked-planes">
      <style>{`
.f-stacked-planes { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-stacked-planes * { box-sizing:border-box}
 .f-stacked-planes :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-stacked-planes button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-stacked-planes button:active { scale:.96}
 .f-stacked-planes { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-stacked-planes :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-stacked-planes button:disabled { opacity:.48; cursor:default}
.f-stacked-planes { --acc:#91dafa}
.f-stacked-planes { height:200px; gap:5px; }
.f-stacked-planes i { position:absolute; animation:stacked-planes-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); width:105px; height:105px; background:#487cff42; border:1px solid; transform:rotateX(60deg) rotateZ(45deg); translate:0 calc(var(--i)*15px - 40px)}
@keyframes stacked-planes-motion { to { translate:0}
}
.f-stacked-planes i { border-radius:13px; background:linear-gradient(155deg,#87afff99,#375cd855); filter:hue-rotate(calc(var(--i)*10deg)); box-shadow:inset 0 0 16px #ccedff44; translate:0 calc(var(--i)*21px - 53px)}
@keyframes stacked-planes-motion { to { translate:0 calc(var(--i)*10px - 25px); transform:rotateX(43deg) rotateZ(130deg)}
}
.f-stacked-planes i { background:repeating-linear-gradient(45deg,#91dafa18 0 1px,transparent 1px 7px),#09161ebb; border:1px solid currentColor; border-radius:7px; box-shadow:none; filter:none}
 @media(prefers-reduced-motion:reduce) { .f-stacked-planes,.f-stacked-planes * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
