"use client";
import React from "react";

export default function FlutedGlass({
  src = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=540&q=85",
  label = "Alpine",
} = {}) {
  return (
    <div className="f-fluted-glass">
      <style>{`
.f-fluted-glass { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-fluted-glass * { box-sizing:border-box}
 .f-fluted-glass :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-fluted-glass button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-fluted-glass button:active { scale:.96}
 .f-fluted-glass { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-fluted-glass :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-fluted-glass button:disabled { opacity:.48; cursor:default}
.f-fluted-glass { --acc:#ff995b}
.f-fluted-glass section { width:250px; height:180px; border-radius:18px; background-size:cover; overflow:hidden; position:relative}
.f-fluted-glass section:after { content:""; position:absolute; inset:0; background:repeating-linear-gradient(90deg,#fff4,transparent 6px,#0002 10px); backdrop-filter:blur(3px); transition:.6s}
.f-fluted-glass section:hover:after { translate:100%}
.f-fluted-glass b { position:absolute; bottom:18px; left:18px; color:white; font-size:24px; z-index:1}
.f-fluted-glass section { width:272px; height:206px}
.f-fluted-glass section:after { inset:0 0 0 46%; border-left:1px solid #fff6}
.f-fluted-glass b { font:italic 33px Georgia; text-shadow:0 2px 9px #0009}
.f-fluted-glass section { border:1px solid var(--ln3); border-radius:10px; filter:saturate(.7)}
.f-fluted-glass b { font:500 27px system-ui; letter-spacing:-.055em; border-bottom:1px solid #ffffff70}
 @media(prefers-reduced-motion:reduce) { .f-fluted-glass,.f-fluted-glass * { animation:none!important; transition:none!important}
}

`}</style>
      <section style={{ backgroundImage: "url(" + src + ")" }}>
        <b>{label}</b>
      </section>
    </div>
  );
}
