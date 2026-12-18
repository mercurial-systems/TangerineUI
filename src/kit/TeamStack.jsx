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

export default function TeamStack({
  people = ["James", "Dana", "August", "Maya"],
} = {}) {
  return (
    <div className="f-team-stack">
      <style>{`
.f-team-stack { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-team-stack * { box-sizing:border-box}
 .f-team-stack :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-team-stack button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-team-stack button:active { scale:.96}
 .f-team-stack { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-team-stack :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-team-stack button:disabled { opacity:.48; cursor:default}
.f-team-stack svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-team-stack .identicon rect:not(:first-child) { fill:var(--acc)}
.f-team-stack { --acc:#b7a3ff}
.f-team-stack { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-team-stack small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-team-stack strong { letter-spacing:-.045em; font-weight:520}
.f-team-stack b { font-weight:550}
.f-team-stack input { accent-color:var(--acc)}
.f-team-stack { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-team-stack section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-team-stack a { color:var(--tx); text-decoration:none}
.f-team-stack a:hover { color:var(--acc)}
.f-team-stack strong { font-size:24px}
.f-team-stack img { object-fit:cover; width:100%; border-radius:7px}
.f-team-stack { width:fit-content; align-items:center; gap:12px}
.f-team-stack section { gap:0}
.f-team-stack section b+b { margin-left:-7px}
.f-team-stack b:nth-child(2n) { --acc:#93eccb}
.f-team-stack b:nth-child(3n) { --acc:#ffbf8a}
.f-team-stack b:hover { transform:translateY(-5px); z-index:1}
 @media(prefers-reduced-motion:reduce) { .f-team-stack,.f-team-stack * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        {people.map((x) => (
          <b key={x} title={x}>
            <Identicon address={x} size={45} />
          </b>
        ))}
      </section>
      <small>{people.length} members</small>
    </div>
  );
}
