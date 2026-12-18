"use client";
import React from "react";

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

export default function SkeletonLines({
  color = "#b7a3ff",
  label = "Loading",
} = {}) {
  return (
    <div className="f-skeleton-lines">
      <style>{`
.f-skeleton-lines { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-skeleton-lines * { box-sizing:border-box}
 .f-skeleton-lines :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-skeleton-lines button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-skeleton-lines button:active { scale:.96}
 .f-skeleton-lines { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-skeleton-lines :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-skeleton-lines button:disabled { opacity:.48; cursor:default}
.f-skeleton-lines svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-skeleton-lines .identicon rect:not(:first-child) { fill:var(--acc)}
.f-skeleton-lines { --acc:#b7a3ff}
.f-skeleton-lines section { display:flex; align-items:center; justify-content:center; gap:5px; position:relative}
.f-skeleton-lines i { display:block; background:currentColor; animation:skeleton-lines-motion 1s ease-in-out infinite}
.f-skeleton-lines section { width:234px; background:#090909; border:1px solid var(--ln2); padding:17px; display:grid; grid-template-columns:38px 1fr; gap:6px 14px; border-radius:12px}
.f-skeleton-lines svg { grid-row:span 3; opacity:.7}
.f-skeleton-lines i { height:6px; background:linear-gradient(90deg,#181818,#3b3a43,#181818) 0/200%; border-radius:2px; animation-duration:1.8s}
.f-skeleton-lines i:first-of-type { width:58%}
.f-skeleton-lines i:last-child { width:78%}
@keyframes skeleton-lines-motion { to { background-position:200%}
}
 @media(prefers-reduced-motion:reduce) { .f-skeleton-lines,.f-skeleton-lines * { animation:none!important; transition:none!important}
}

`}</style>
      <section role="status" aria-label={label} style={{ color }}>
        <Identicon address={label} size={38} />
        {Array.from({ length: 3 }, (_, i) => (
          <i key={i} style={{ animationDelay: i * -0.15 + "s" }} />
        ))}
      </section>
    </div>
  );
}
