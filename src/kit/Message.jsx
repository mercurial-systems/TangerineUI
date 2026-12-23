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
const ThumbsUp = (props) => (
  <BridleIcon {...props}>
    <path d="M4.5 10h1a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1 -1.5 1.5h-1a1.5 1.5 0 0 1 -1.5 -1.5v-7a1.5 1.5 0 0 1 1.5 -1.5ZM9 10l3.5-6.5a2 2 0 0 1 2.8 1.3L14.5 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H9Z" />
  </BridleIcon>
);
const RefreshCw = (props) => (
  <BridleIcon {...props}>
    <path d="M16 5.07A8 8 0 0 1 14.74 19.52M18.32 21.19L14.74 19.52L16.41 15.93M8 18.93A8 8 0 0 1 9.26 4.48M5.68 2.81L9.26 4.48L7.59 8.07" />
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

export default function Message({
  sender = "Assistant",
  text = "Your report is ready to review.",
  onFeedback,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-message">
      <style>{`
.f-message { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-message * { box-sizing:border-box}
 .f-message :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-message button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-message button:active { scale:.96}
 .f-message { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-message :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-message button:disabled { opacity:.48; cursor:default}
.f-message svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-message .identicon rect:not(:first-child) { fill:var(--acc)}
.f-message { --acc:#b7a3ff}
.f-message { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-message section,.f-message header,.f-message form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-message section b { margin-right:auto; font-weight:550}

.f-message small { color:#aaaab5; font-size:12px}

.f-message svg { width:17px; height:17px; color:var(--acc)}

.f-message button,.f-message a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-message button:hover,.f-message a:hover { background:#ffffff20}

.f-message button:disabled { opacity:.5}

.f-message button[aria-pressed=true],.f-message button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-message input,.f-message textarea,.f-message select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-message p,.f-message pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-message summary { cursor:pointer}

.f-message progress { width:100%; accent-color:#ff7941; height:9px}

.f-message article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-message input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-message { letter-spacing:-.015em}
.f-message section b { font-weight:560}
.f-message small { font-size:11.5px}
.f-message section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-message section:last-child { border-top:1px solid #ffffff12; padding-top:12px}
.f-message p { line-height:1.65}
.f-message { background:none; border:none; box-shadow:none; padding:12px; gap:12px}
.f-message section:first-of-type svg { background:linear-gradient(135deg,#d8bfff,#643bf3); color:white; border-radius:50%; width:29px; height:29px; padding:6px}
.f-message section:last-child { gap:6px; padding-top:8px}
.f-message button { background:none; border:0; padding:6px; color:#b7b6be}
.f-message button svg { color:inherit; width:14px; height:14px}
.f-message { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-message :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-message { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-message small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-message strong { letter-spacing:-.045em; font-weight:520}
.f-message b { font-weight:550}
.f-message input { accent-color:var(--acc)}
.f-message :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-message :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-message :is(input,textarea)::placeholder { color:#898f8c}
.f-message :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-message button { border-radius:8px; box-shadow:none}
.f-message button:hover { filter:brightness(1.16)}
.f-message input[type=checkbox] { accent-color:var(--acc)}
.f-message section svg { color:var(--acc)}
.f-message>section>small { font:10.5px var(--mono)}
.f-message>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-message>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-message>section:first-of-type>svg { color:var(--acc)}
.f-message p { font-size:15px; line-height:1.55}
.f-message section button[aria-pressed=true] { color:var(--acc); background:#211d29}
.f-message section svg.identicon { background:none; padding:0; border-radius:6px; width:26px; height:26px}
 @media(prefers-reduced-motion:reduce) { .f-message,.f-message * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Identicon address={sender} size={26} />
        <b>{sender}</b>
      </section>
      <p>{text}</p>
      <section>
        {["Useful", "Try again"].map((x) => (
          <button
            key={x}
            aria-pressed={v === x}
            onClick={() => {
              set(x);
              onFeedback?.(x);
            }}
          >
            {x === "Useful" ? <ThumbsUp /> : <RefreshCw />}
            {x}
          </button>
        ))}
      </section>
    </div>
  );
}
