"use client";
import React from "react";

export default function Highlighter({ text = "Highlight" } = {}) {
  return (
    <div className="f-highlighter">
      <style>{`
.f-highlighter { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-highlighter * { box-sizing:border-box}
 .f-highlighter :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-highlighter button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-highlighter button:active { scale:.96}
 .f-highlighter { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-highlighter :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-highlighter button:disabled { opacity:.48; cursor:default}
.f-highlighter { --acc:#e6c77b}
.f-highlighter { max-width:95%; line-height:1.08; text-align:center}
.f-highlighter strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-highlighter strong { font:italic 50px Georgia; background:linear-gradient(#e6c77b99,#e6c77b99) no-repeat 0 85%/100% 24%; animation:highlighter-motion 4s infinite}
@keyframes highlighter-motion { 0%,100% { background-size:0 24%}
30%,82% { background-size:100% 24%}
}
 @media(prefers-reduced-motion:reduce) { .f-highlighter,.f-highlighter * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>{text}</strong>
    </div>
  );
}
