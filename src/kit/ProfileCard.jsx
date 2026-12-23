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
function Mail(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-9a2.5 2.5 0 0 1 2.5 -2.5Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M3.5 6.5 12 13l8.5-6.5" />
      </g>
      <path d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" />
    </BridleIcon>
  );
}
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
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

export default function ProfileCard({
  name = "Mia Kim",
  role = "Product designer",
  email = "mia@example.com",
} = {}) {
  return (
    <div className="f-profile-card">
      <style>{`
.f-profile-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-profile-card * { box-sizing:border-box}
 .f-profile-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-profile-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-profile-card button:active { scale:.96}
 .f-profile-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-profile-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-profile-card button:disabled { opacity:.48; cursor:default}
.f-profile-card svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-profile-card .identicon rect:not(:first-child) { fill:var(--acc)}
.f-profile-card { --acc:#b7a3ff}
.f-profile-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-profile-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-profile-card strong { letter-spacing:-.045em; font-weight:520}
.f-profile-card b { font-weight:550}
.f-profile-card input { accent-color:var(--acc)}
.f-profile-card { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-profile-card section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-profile-card a { color:var(--tx); text-decoration:none}
.f-profile-card a:hover { color:var(--acc)}
.f-profile-card strong { font-size:24px}
.f-profile-card img { object-fit:cover; width:100%; border-radius:7px}
.f-profile-card>section { justify-content:flex-start; gap:14px}
.f-profile-card div { display:grid; gap:4px}
.f-profile-card strong { font-size:20px}
.f-profile-card a { border-top:1px solid var(--ln); padding-top:14px; display:flex; align-items:center; gap:9px}
.f-profile-card a svg:last-child { margin-left:auto}
 @media(prefers-reduced-motion:reduce) { .f-profile-card,.f-profile-card * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Identicon address={name} size={52} />
        <div>
          <strong>{name}</strong>
          <small>{role}</small>
        </div>
      </section>
      <a href={"mailto:" + email}>
        <Mail size={16} />
        Get in touch
        <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
