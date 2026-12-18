"use client";
import React, { useState } from "react";

export default function ExpandingGallery({
  images = [
    "1470770841072-f978cf4d019e",
    "1500530855697-b586d89ba3ee",
    "1470252649378-9c29740c9fa8",
    "1464822759023-fed622ff2c3b",
  ].map(
    (id) =>
      "https://images.unsplash.com/photo-" +
      id +
      "?auto=format&fit=crop&w=540&q=85",
  ),
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-expanding-gallery">
      <style>{`
.f-expanding-gallery { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-expanding-gallery * { box-sizing:border-box}
 .f-expanding-gallery :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-expanding-gallery button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-expanding-gallery button:active { scale:.96}
 .f-expanding-gallery { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-expanding-gallery :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-expanding-gallery button:disabled { opacity:.48; cursor:default}
.f-expanding-gallery { --acc:#ff995b}
.f-expanding-gallery { width:90%; max-width:650px; height:75%; gap:6px}
.f-expanding-gallery button { height:100%; background-size:cover; background-position:center; border-radius:13px; transition:flex .65s cubic-bezier(.18,.84,.28,1)}
.f-expanding-gallery button { border-radius:7px; filter:grayscale(.85); border:1px solid var(--ln2)}
.f-expanding-gallery button:is(:hover,:focus,[aria-pressed=true],[aria-expanded=true]) { filter:none}
.f-expanding-gallery img { border-radius:0}
 @media(prefers-reduced-motion:reduce) { .f-expanding-gallery,.f-expanding-gallery * { animation:none!important; transition:none!important}
}

`}</style>
      {images.map((src, i) => (
        <button
          key={src}
          onFocus={() => set(i)}
          onClick={() => set(i)}
          onPointerEnter={() => set(i)}
          aria-label={"Select photo " + (i + 1)}
          aria-pressed={v === i}
          style={{ flex: v === i ? 5 : 1, backgroundImage: "url(" + src + ")" }}
        />
      ))}
    </div>
  );
}
