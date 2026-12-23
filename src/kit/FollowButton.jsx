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
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
function UserPlus(props) {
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
          d="M14.9 16.5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z"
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
          d="M14.9 16.5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M6.2 8a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M3 20a7 7 0 0 1 14 0Z" />
      </g>
      <path d="M14.9 16.5a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0ZM18.5 14.9v3.2M16.9 16.5h3.2" />
    </BridleIcon>
  );
}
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

export default function FollowButton({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-follow-button">
      <style>{`
.f-follow-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-follow-button * { box-sizing:border-box}
 .f-follow-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-follow-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-follow-button button:active { scale:.96}
 .f-follow-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-follow-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-follow-button button:disabled { opacity:.48; cursor:default}
.f-follow-button svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-follow-button .identicon rect:not(:first-child) { fill:var(--acc)}
.f-follow-button { --acc:#b7a3ff}
.f-follow-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-follow-button button:hover { border-color:#ffffff60; background:#181919}
.f-follow-button button svg { width:17px; height:17px; transition:.3s}
.f-follow-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-follow-button button { background:var(--tx); color:#070707; border-radius:24px; padding-left:7px}
.f-follow-button button[aria-pressed=true] { background:#191822; color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-follow-button,.f-follow-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        <Identicon address="Follow" size={28} />
        {v ? <Check size={19} /> : <UserPlus size={19} />}
        {v ? "Following" : "Follow"}
      </button>
    </div>
  );
}
