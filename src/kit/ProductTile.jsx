"use client";
import React from "react";

export default function ProductTile({
  src = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=540&q=85",
  name = "Alpine print",
  price = "$48",
} = {}) {
  return (
    <div className="f-product-tile">
      <style>{`
.f-product-tile { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-product-tile * { box-sizing:border-box}
 .f-product-tile :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-product-tile button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-product-tile button:active { scale:.96}
 .f-product-tile { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-product-tile :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-product-tile button:disabled { opacity:.48; cursor:default}
.f-product-tile { --acc:#ff995b}
.f-product-tile { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-product-tile small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-product-tile strong { letter-spacing:-.045em; font-weight:520}
.f-product-tile b { font-weight:550}
.f-product-tile input { accent-color:var(--acc)}
.f-product-tile { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-product-tile section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-product-tile a { color:var(--tx); text-decoration:none}
.f-product-tile a:hover { color:var(--acc)}
.f-product-tile strong { font-size:24px}
.f-product-tile img { object-fit:cover; width:100%; border-radius:7px}
.f-product-tile { padding:7px; gap:10px}
.f-product-tile img { height:162px}
.f-product-tile section { padding:3px 7px 9px}
.f-product-tile b { font:13px var(--mono); color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-product-tile,.f-product-tile * { animation:none!important; transition:none!important}
}

`}</style>
      <img height="118" alt={name} src={src} />
      <section>
        {name}
        <b>{price}</b>
      </section>
    </div>
  );
}
