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
const Star = (props) => (
  <BridleIcon {...props}>
    <path d="M12 3L14.59 9.04L21.13 9.63L16.18 13.96L17.64 20.37L12 17L6.36 20.37L7.82 13.96L2.87 9.63L9.41 9.04Z" />
  </BridleIcon>
);

export default function StarRating({ onChange } = {}) {
  const [v, set] = useState(3);
  return (
    <div className="f-star-rating">
      <style>{`
.f-star-rating { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-star-rating * { box-sizing:border-box}
 .f-star-rating :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-star-rating button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-star-rating button:active { scale:.96}
 .f-star-rating { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-star-rating :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-star-rating button:disabled { opacity:.48; cursor:default}
.f-star-rating { --acc:#ffc674}
.f-star-rating button:hover { scale:1.2}
.f-star-rating { gap:8px}
.f-star-rating button { display:grid; transition:.28s cubic-bezier(.2,1.8,.35,1)}
.f-star-rating button:hover { translate:0 -4px}
.f-star-rating button[aria-pressed=true] { filter:drop-shadow(0 2px 7px #ffb30055)}
.f-star-rating { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-star-rating :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-star-rating { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-star-rating small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-star-rating strong { letter-spacing:-.045em; font-weight:520}
.f-star-rating b { font-weight:550}
.f-star-rating input { accent-color:var(--acc)}
.f-star-rating { padding:10px 14px; gap:9px}
.f-star-rating:focus-within { border-color:var(--acc)}
.f-star-rating button svg { width:25px; height:25px; filter:none; stroke-width:1.5}
.f-star-rating button[aria-pressed=true] svg { fill:var(--acc); stroke:var(--acc)}
.f-star-rating output { font:13px var(--mono); padding-left:12px; border-left:1px solid var(--ln2)}
 @media(prefers-reduced-motion:reduce) { .f-star-rating,.f-star-rating * { animation:none!important; transition:none!important}
}

`}</style>
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          aria-pressed={i <= v}
          aria-label={i + " stars"}
          onClick={() => {
            set(i);
            onChange?.(i);
          }}
        >
          <Star
            size={34}
            color={i <= v ? "#ffa900" : "#57575e"}
            fill={i <= v ? "#ffc342" : "#29292e"}
          />
        </button>
      ))}
      <output>{v}/5</output>
    </div>
  );
}
