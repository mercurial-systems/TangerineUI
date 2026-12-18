"use client";
import React from "react";

export default function ProgressSweep({
  color = "#ff793e",
  label = "Loading",
} = {}) {
  return (
    <div className="f-progress-sweep">
      <style>{`
.f-progress-sweep { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-progress-sweep * { box-sizing:border-box}
 .f-progress-sweep :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-progress-sweep button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-progress-sweep button:active { scale:.96}
 .f-progress-sweep { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-progress-sweep :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-progress-sweep button:disabled { opacity:.48; cursor:default}
.f-progress-sweep { --acc:#ff793e}
.f-progress-sweep section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-progress-sweep i { display:block; background:currentColor; animation:progress-sweep-motion 1s ease-in-out infinite}
.f-progress-sweep section { height:12px; width:190px; overflow:hidden; background:#242421; mask:repeating-linear-gradient(90deg,black 0 7px,transparent 7px 10px)}
.f-progress-sweep i { height:100%; width:40%; animation-duration:1.7s}
@keyframes progress-sweep-motion { from { translate:-180%}
to { translate:180%}
}
 @media(prefers-reduced-motion:reduce) { .f-progress-sweep,.f-progress-sweep * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 1 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
