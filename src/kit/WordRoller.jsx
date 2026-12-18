"use client";
import React, { useState, useEffect } from "react";

export default function WordRoller({
  words = ["Imagine", "Design", "Build"],
  prefix = "Time to",
} = {}) {
  const [v, set] = useState(0);
  useEffect(() => {
    let id = setInterval(() => set((x) => (x + 1) % words.length), 2000);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <div className="f-word-roller">
      <style>{`
.f-word-roller { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-word-roller * { box-sizing:border-box}
 .f-word-roller :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-word-roller button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-word-roller button:active { scale:.96}
 .f-word-roller { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-word-roller :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-word-roller button:disabled { opacity:.48; cursor:default}
.f-word-roller { --acc:#9ee1c8}
.f-word-roller { max-width:95%; line-height:1.08; text-align:center}
.f-word-roller strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-word-roller strong { font-size:44px; animation:word-roller-motion .5s}
@keyframes word-roller-motion { from { translate:0 20px; opacity:0}
}
.f-word-roller { color:var(--tangerine-ink,inherit)}
.f-word-roller strong { font-size:47px; letter-spacing:-.07em; font-weight:560; color:#adf7ca; max-width:100%; text-align:center; overflow-wrap:anywhere}
.f-word-roller { flex-direction:column; gap:0}
.f-word-roller small { font:italic 20px Georgia; color:#b2bdb3}
.f-word-roller small { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-word-roller strong { color:var(--acc); font-weight:480; animation:word-roller-motion .42s both}
 @media(prefers-reduced-motion:reduce) { .f-word-roller,.f-word-roller * { animation:none!important; transition:none!important}
}

`}</style>
      {prefix && <small>{prefix}</small>}
      <strong key={v}>{words[v]}</strong>
    </div>
  );
}
