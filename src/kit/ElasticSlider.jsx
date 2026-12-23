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
const Volume2 = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 9.5h3l5-4.2v13.4l-5-4.2h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1ZM15 9a4 4 0 0 1 0 6M17.8 6.3a8 8 0 0 1 0 11.4" />
  </BridleIcon>
);

export default function ElasticSlider({ onChange } = {}) {
  const [v, set] = useState(62);
  return (
    <div className="f-elastic-slider">
      <style>{`
.f-elastic-slider { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-elastic-slider * { box-sizing:border-box}
 .f-elastic-slider :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-elastic-slider button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-elastic-slider button:active { scale:.96}
 .f-elastic-slider { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-elastic-slider :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-elastic-slider button:disabled { opacity:.48; cursor:default}
.f-elastic-slider { --acc:#ff793e}
.f-elastic-slider div { width:222px; color:#eee}
.f-elastic-slider section { display:flex; justify-content:space-between; margin-bottom:14px; align-items:center}
.f-elastic-slider output { font-variant-numeric:tabular-nums}
.f-elastic-slider input { appearance:none; width:100%; height:12px; border-radius:12px; background:linear-gradient(90deg,#ff7635 var(--level),#ffffff24 var(--level)); cursor:grab; transition:transform .45s cubic-bezier(.2,2,.4,1)}
.f-elastic-slider input:active { transform:scaleY(1.55); cursor:grabbing}
.f-elastic-slider input::-webkit-slider-thumb { appearance:none; width:8px; height:14px; background:white; border-radius:9px; box-shadow:0 0 9px #0006}
.f-elastic-slider { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-elastic-slider :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-elastic-slider>div { background:#0b0b0a; padding:16px; border-radius:11px; border:1px solid var(--ln2)}
.f-elastic-slider output { font:14px var(--mono); color:var(--heat)}
.f-elastic-slider input { border-radius:3px; mask:repeating-linear-gradient(90deg,black 0 7px,transparent 7px 8px)}
 @media(prefers-reduced-motion:reduce) { .f-elastic-slider,.f-elastic-slider * { animation:none!important; transition:none!important}
}

`}</style>
      <div>
        <section>
          <Volume2 size={18} />
          <output>{v}%</output>
        </section>
        <input
          type="range"
          min="0"
          max="100"
          aria-label="Volume"
          value={v}
          style={{ "--level": v + "%" }}
          onChange={(e) => {
            set(+e.target.value);
            onChange?.(+e.target.value);
          }}
        />
      </div>
    </div>
  );
}
