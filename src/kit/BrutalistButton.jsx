"use client";
import React from "react";
import { ShoppingCart } from "lucide-react";

export default function BrutalistButton({ label = "Shop now", onClick } = {}) {
  return (
    <div className="f-brutalist-button">
      <style>{`
.f-brutalist-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-brutalist-button * { box-sizing:border-box}
 .f-brutalist-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-brutalist-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-brutalist-button button:active { scale:.96}
 .f-brutalist-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-brutalist-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-brutalist-button button:disabled { opacity:.48; cursor:default}
.f-brutalist-button { --acc:#e6c77b}
.f-brutalist-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-brutalist-button button:hover { border-color:#ffffff60; background:#181919}
.f-brutalist-button button svg { width:17px; height:17px; transition:.3s}
.f-brutalist-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-brutalist-button button { background:var(--acc); color:black; border-radius:1px; font:600 13px var(--mono); text-transform:uppercase; box-shadow:3px 3px 0 #83672e}
.f-brutalist-button button:hover { box-shadow:none; translate:2px 2px}
 @media(prefers-reduced-motion:reduce) { .f-brutalist-button,.f-brutalist-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        {label}
        <ShoppingCart size={18} />
      </button>
    </div>
  );
}
