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
const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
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

export default function MessageToast({
  message = "New message",
  onDismiss,
  description = "Nora left a comment on your draft.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-message-toast">
      <style>{`
.f-message-toast { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-message-toast * { box-sizing:border-box}
 .f-message-toast :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-message-toast button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-message-toast button:active { scale:.96}
 .f-message-toast { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-message-toast :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-message-toast button:disabled { opacity:.48; cursor:default}
.f-message-toast svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-message-toast .identicon rect:not(:first-child) { fill:var(--acc)}
.f-message-toast { --acc:#c4acff}
.f-message-toast { width:min(326px,92%)}
.f-message-toast section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:message-toast-motion .3s}
.f-message-toast section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-message-toast section div { display:grid; gap:4px; font-size:13px}
.f-message-toast section b { font-weight:560}
.f-message-toast small { color:var(--t4); font-size:12px}
.f-message-toast button { color:var(--t4); padding:6px; margin-left:auto}
.f-message-toast>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes message-toast-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-message-toast section { border-radius:16px}
 @media(prefers-reduced-motion:reduce) { .f-message-toast,.f-message-toast * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="status">
          <Identicon address={message} size={33} />
          <div>
            <b>{message}</b>
            {description && <small>{description}</small>}
          </div>
          <button
            aria-label="Dismiss"
            onClick={() => {
              set(true);
              onDismiss?.();
            }}
          >
            <X size={15} />
          </button>
        </section>
      )}
    </div>
  );
}
