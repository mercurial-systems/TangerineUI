"use client";
import React from "react";

export default function ElasticBar({
  color = "#b6a5ff",
  label = "Loading",
} = {}) {
  return (
    <div className="f-elastic-bar">
      <style>{`
.f-elastic-bar { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-elastic-bar * { box-sizing:border-box}
 .f-elastic-bar :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-elastic-bar button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-elastic-bar button:active { scale:.96}
 .f-elastic-bar { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-elastic-bar :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-elastic-bar button:disabled { opacity:.48; cursor:default}
.f-elastic-bar { --acc:#b6a5ff}
.f-elastic-bar section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-elastic-bar i { display:block; background:currentColor; animation:elastic-bar-motion 1s ease-in-out infinite}
.f-elastic-bar section { background:#191820; border-radius:4px; width:120px; height:6px}
.f-elastic-bar i { width:44px; height:6px; border-radius:5px; animation-duration:1.6s}
@keyframes elastic-bar-motion { 0%,100% { translate:-38px}
25%,75% { scale:2 1}
50% { translate:38px}
}
 @media(prefers-reduced-motion:reduce) { .f-elastic-bar,.f-elastic-bar * { animation:none!important; transition:none!important}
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
