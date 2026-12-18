"use client";
import React from "react";

export default function ChasingCubes({
  color = "#b7a3ff",
  label = "Loading",
} = {}) {
  return (
    <div className="f-chasing-cubes">
      <style>{`
.f-chasing-cubes { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-chasing-cubes * { box-sizing:border-box}
 .f-chasing-cubes :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-chasing-cubes button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-chasing-cubes button:active { scale:.96}
 .f-chasing-cubes { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-chasing-cubes :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-chasing-cubes button:disabled { opacity:.48; cursor:default}
.f-chasing-cubes { --acc:#b7a3ff}
.f-chasing-cubes section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-chasing-cubes i { display:block; background:currentColor; animation:chasing-cubes-motion 1s ease-in-out infinite}
.f-chasing-cubes section { gap:8px; animation:chasing-cubes-motion-turn 2s infinite}
.f-chasing-cubes i { width:15px; height:15px; border-radius:3px}
.f-chasing-cubes i+i { background:none; border:1px solid}
@keyframes chasing-cubes-motion { 50% { scale:.65}
}
@keyframes chasing-cubes-motion-turn { 50% { rotate:180deg}
100% { rotate:360deg}
}
 @media(prefers-reduced-motion:reduce) { .f-chasing-cubes,.f-chasing-cubes * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        {Array.from({ length: 2 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
