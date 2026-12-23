"use client";
import React, { useState } from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);

export default function TravelCarousel({
  images = [
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=540&q=85",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=540&q=85",
  ],
  titles = [
    "Still waters",
    "Out west",
    "Daybreak",
    "Altitude",
    "Coast",
    "Tides",
  ],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-travel-carousel">
      <style>{`
.f-travel-carousel { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-travel-carousel * { box-sizing:border-box}
 .f-travel-carousel :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-travel-carousel button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-travel-carousel button:active { scale:.96}
 .f-travel-carousel { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-travel-carousel :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-travel-carousel button:disabled { opacity:.48; cursor:default}
.f-travel-carousel { --acc:#ff995b}
.f-travel-carousel { color-scheme:dark; color:#f4f4f6; background:linear-gradient(145deg,#202023,#18181b); border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:18px; padding:18px; width:270px}
.f-travel-carousel { height:205px; color:white; overflow:hidden; align-items:end; justify-content:space-between; isolation:isolate; font-size:19px}
.f-travel-carousel img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:-1; filter:brightness(.78)}
 .f-travel-carousel button { background:#fff4; display:grid; padding:7px; border-radius:50%; backdrop-filter:blur(10px)}
.f-travel-carousel { letter-spacing:-.018em; font-size:13px}
.f-travel-carousel input,.f-travel-carousel select,.f-travel-carousel textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-travel-carousel :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-travel-carousel button:disabled { opacity:.55; cursor:default}
.f-travel-carousel { width:295px; height:222px; border-radius:22px; font-size:23px; letter-spacing:-.04em}
.f-travel-carousel:after { content:""; position:absolute; inset:0; background:linear-gradient(transparent 40%,#0008); z-index:-1}
.f-travel-carousel img { animation:travel-carousel-motion .5s}
@keyframes travel-carousel-motion { from { scale:1.12; opacity:.35}
}
.f-travel-carousel { border-radius:12px; padding:18px; height:224px}
.f-travel-carousel span { font-weight:500}
.f-travel-carousel small { position:absolute; top:15px; left:15px; background:#050505a6; color:white; padding:5px 9px; border-radius:5px}
.f-travel-carousel img { border-radius:0}
 @media(prefers-reduced-motion:reduce) { .f-travel-carousel,.f-travel-carousel * { animation:none!important; transition:none!important}
}

`}</style>
      <small>
        {String(v + 1).padStart(2, "0")} / {images.length}
      </small>
      <img key={v} src={images[v]} alt="" />
      <span>{titles[v]}</span>
      <button aria-label="Next" onClick={() => set((v + 1) % images.length)}>
        <ArrowRight />
      </button>
    </div>
  );
}
