"use client";
import React, { useState } from "react";

export default function ImageGallery({
  images = [
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=540&q=85",
  ],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-image-gallery">
      <style>{`
.f-image-gallery { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-image-gallery * { box-sizing:border-box}
 .f-image-gallery :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-image-gallery button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-image-gallery button:active { scale:.96}
 .f-image-gallery { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-image-gallery :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-image-gallery button:disabled { opacity:.48; cursor:default}
.f-image-gallery { --acc:#ff995b}
.f-image-gallery { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-image-gallery { flex-direction:column; align-items:stretch}
.f-image-gallery strong { font-size:23px; letter-spacing:-.04em}
.f-image-gallery small { color:#b0b1bc}
.f-image-gallery section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-image-gallery p { margin:0}
.f-image-gallery a { color:#8ab3ff}
.f-image-gallery img { width:100%; object-fit:cover; border-radius:10px}
.f-image-gallery { letter-spacing:-.018em; font-size:13px}
.f-image-gallery input,.f-image-gallery select,.f-image-gallery textarea { outline-offset:2px; accent-color:var(--acc)}
.f-image-gallery :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-image-gallery button:disabled { opacity:.55; cursor:default}
.f-image-gallery { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-image-gallery strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-image-gallery button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-image-gallery button:hover { filter:brightness(1.15); translate:0 -1px}
.f-image-gallery :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-image-gallery input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-image-gallery input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-image-gallery input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-image-gallery small { color:#b0b0bc}
.f-image-gallery { padding:11px}
.f-image-gallery>img { height:205px; animation:image-gallery-motion .35s}
.f-image-gallery section { display:grid; grid-template-columns:repeat(auto-fit,minmax(30px,1fr)); gap:5px}
.f-image-gallery button { min-width:0; padding:0; overflow:hidden; border:2px solid transparent; border-radius:8px; opacity:.65}
.f-image-gallery button[aria-pressed=true] { border-color:#fff; opacity:1}
.f-image-gallery button img { border-radius:6px; height:36px}
@keyframes image-gallery-motion { from { opacity:.4; scale:.98}
}
.f-image-gallery { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-image-gallery :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-image-gallery { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-image-gallery small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-image-gallery strong { letter-spacing:-.045em; font-weight:520}
.f-image-gallery b { font-weight:550}
.f-image-gallery input { accent-color:var(--acc)}
.f-image-gallery :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-image-gallery :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-image-gallery :is(input,textarea)::placeholder { color:#898f8c}
.f-image-gallery :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-image-gallery button { border-radius:8px; box-shadow:none}
.f-image-gallery button:hover { filter:brightness(1.16)}
.f-image-gallery input[type=checkbox] { accent-color:var(--acc)}
.f-image-gallery section svg { color:var(--acc)}
.f-image-gallery>section>small { font:10.5px var(--mono)}
.f-image-gallery { padding:7px}
.f-image-gallery>img { height:185px; border-radius:9px}
.f-image-gallery section button { filter:grayscale(.75); border-radius:5px}
.f-image-gallery section button[aria-pressed=true] { filter:none; outline:1px solid var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-image-gallery,.f-image-gallery * { animation:none!important; transition:none!important}
}

`}</style>
      <img key={v} height="130" alt="" src={images[v]} />
      <section>
        {images.map((url, i) => (
          <button
            aria-pressed={v === i}
            key={i}
            aria-label={"Photo " + (i + 1)}
            onClick={() => set(i)}
          >
            <img height="32" alt="" src={url} />
          </button>
        ))}
      </section>
    </div>
  );
}
