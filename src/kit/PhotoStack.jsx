"use client";
import React, { useState } from "react";

export default function PhotoStack({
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
    <div className="f-photo-stack">
      <style>{`
.f-photo-stack { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-photo-stack * { box-sizing:border-box}
 .f-photo-stack :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-photo-stack button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-photo-stack button:active { scale:.96}
 .f-photo-stack { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-photo-stack :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-photo-stack button:disabled { opacity:.48; cursor:default}
.f-photo-stack { --acc:#ff995b}
.f-photo-stack button { display:grid; place-items:center}
 .f-photo-stack img { grid-area:1/1; width:126px; height:148px; border:5px solid white; border-radius:13px; box-shadow:0 4px 14px #0003; object-fit:cover; transition:.4s}
 .f-photo-stack button:hover img { transform:translateY(-7px) scale(1.04)}
.f-photo-stack button:hover img:first-child { translate:-72px 3px!important; rotate:-21deg!important}
.f-photo-stack button:hover img:nth-child(2) { translate:72px 3px!important; rotate:21deg!important}
.f-photo-stack img { border:1px solid #ffffff45; border-radius:7px; padding:4px; background:#0a0a0a; width:135px; height:167px}
.f-photo-stack button { position:relative}
.f-photo-stack button:after { content:attr(data-page); position:absolute; bottom:12px; z-index:4; background:#090909cc; color:white; font:10px var(--mono); border-radius:4px; padding:4px 8px}
 @media(prefers-reduced-motion:reduce) { .f-photo-stack,.f-photo-stack * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        data-page={v + 1 + " / " + images.length}
        aria-label="Cycle photos"
        onClick={() => set((v + 1) % images.length)}
      >
        {[-1, 1, 0].map((n, i) => (
          <img
            key={n}
            alt=""
            style={{
              rotate: n * 15 + "deg",
              translate: n * 55 + "px " + (n ? 7 : -5) + "px",
            }}
            src={images[(v + i) % images.length]}
          />
        ))}
      </button>
    </div>
  );
}
