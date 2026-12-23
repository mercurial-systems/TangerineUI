"use client";
import React from "react";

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
const Quote = (props) => (
  <BridleIcon {...props}>
    <path d="M4 18v-4.5C4 9.8 5.8 7.2 9.5 6l.8 1.8C8.2 8.8 7.3 10.3 7.2 12H10v6ZM13.5 18v-4.5c0-3.7 1.8-6.3 5.5-7.5l.8 1.8c-2.1 1-3 2.5-3.1 4.2h2.8v6Z" />
  </BridleIcon>
);
function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

export default function Testimonial({
  quote = "The details make the design.",
  author = "Alex · Studio North",
} = {}) {
  return (
    <div className="f-testimonial">
      <style>{`
.f-testimonial { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-testimonial * { box-sizing:border-box}
 .f-testimonial :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-testimonial button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-testimonial button:active { scale:.96}
 .f-testimonial { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-testimonial :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-testimonial button:disabled { opacity:.48; cursor:default}
.f-testimonial svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-testimonial .identicon rect:not(:first-child) { fill:var(--acc)}
.f-testimonial { --acc:#b7a3ff}
.f-testimonial { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-testimonial small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-testimonial strong { letter-spacing:-.045em; font-weight:520}
.f-testimonial b { font-weight:550}
.f-testimonial input { accent-color:var(--acc)}
.f-testimonial { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-testimonial section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-testimonial a { color:var(--tx); text-decoration:none}
.f-testimonial a:hover { color:var(--acc)}
.f-testimonial strong { font-size:24px}
.f-testimonial img { object-fit:cover; width:100%; border-radius:7px}
.f-testimonial>svg { color:var(--acc)}
.f-testimonial p { font:26px/1.23 Georgia; letter-spacing:-.04em; margin:0}
.f-testimonial section { justify-content:flex-start; border-top:1px solid var(--ln); padding-top:13px}
 @media(prefers-reduced-motion:reduce) { .f-testimonial,.f-testimonial * { animation:none!important; transition:none!important}
}

`}</style>
      <Quote />
      <p>{quote}</p>
      <section>
        <Identicon address={author} size={29} />
        <small>{author}</small>
      </section>
    </div>
  );
}
