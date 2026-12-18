"use client";
import React from "react";

export default function Hourglass({
  color = "#ffc674",
  label = "Loading",
} = {}) {
  return (
    <div className="f-hourglass">
      <style>{`
.f-hourglass { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-hourglass * { box-sizing:border-box}
 .f-hourglass :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-hourglass button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-hourglass button:active { scale:.96}
 .f-hourglass { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-hourglass :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-hourglass button:disabled { opacity:.48; cursor:default}
.f-hourglass { --acc:#ffc674}
.f-hourglass section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-hourglass i { display:block; background:currentColor; animation:hourglass-motion 1s ease-in-out infinite}
.f-hourglass i { height:34px; width:26px; clip-path:polygon(0 0,100% 0,56% 50%,100% 100%,0 100%,44% 50%); background:linear-gradient(currentColor,transparent,currentColor); border-block:3px solid; animation-duration:2s}
@keyframes hourglass-motion { 0%,54% { rotate:0deg}
100% { rotate:180deg}
}
 @media(prefers-reduced-motion:reduce) { .f-hourglass,.f-hourglass * { animation:none!important; transition:none!important}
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
