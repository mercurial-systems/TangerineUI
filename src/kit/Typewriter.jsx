"use client";
import React from "react";

export default function Typewriter({ text = "Hello." } = {}) {
  return (
    <div className="f-typewriter">
      <style>{`
.f-typewriter { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-typewriter * { box-sizing:border-box}
 .f-typewriter :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-typewriter button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-typewriter button:active { scale:.96}
 .f-typewriter { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-typewriter :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-typewriter button:disabled { opacity:.48; cursor:default}
.f-typewriter { --acc:#2fe6a7}
.f-typewriter { max-width:95%; line-height:1.08; text-align:center}
.f-typewriter strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-typewriter span { color:var(--acc); font:27px var(--mono)}
.f-typewriter strong { font:26px var(--mono); white-space:nowrap; overflow:hidden; width:calc(var(--n)*1ch); border-right:2px solid var(--acc); animation:typewriter-motion 4s -2s steps(var(--n)) infinite}
@keyframes typewriter-motion { 0% { width:0}
55%,100% { width:calc(var(--n)*1ch)}
}
 @media(prefers-reduced-motion:reduce) { .f-typewriter,.f-typewriter * { animation:none!important; transition:none!important}
}

`}</style>
      <span aria-hidden="true">›</span>
      <strong style={{ "--n": Math.max(1, text.length) }}>{text}</strong>
    </div>
  );
}
