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
const Send = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 10.5 20.5 3.5 15 20.5l-3.8-6.7ZM20.5 3.5 11.2 13.8 3.5 10.5Z" />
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

export default function ChatComposer({ onSend } = {}) {
  const [v, set] = useState("How can I help?");
  return (
    <div className="f-chat-composer">
      <style>{`
.f-chat-composer { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-chat-composer * { box-sizing:border-box}
 .f-chat-composer :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-chat-composer button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-chat-composer button:active { scale:.96}
 .f-chat-composer { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-chat-composer :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-chat-composer button:disabled { opacity:.48; cursor:default}
.f-chat-composer svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-chat-composer .identicon rect:not(:first-child) { fill:var(--acc)}
.f-chat-composer { --acc:#b7a3ff}
.f-chat-composer { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-chat-composer { flex-direction:column; align-items:stretch}
.f-chat-composer strong { font-size:23px; letter-spacing:-.04em}
.f-chat-composer small { color:#b0b1bc}
.f-chat-composer section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-chat-composer p { margin:0}
.f-chat-composer a { color:#8ab3ff}
.f-chat-composer img { width:100%; object-fit:cover; border-radius:10px}
.f-chat-composer button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-chat-composer input,.f-chat-composer select,.f-chat-composer textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-chat-composer label { display:grid; gap:8px; width:100%}
.f-chat-composer form { display:flex; gap:6px}
.f-chat-composer section { overflow-wrap:anywhere}
.f-chat-composer { letter-spacing:-.018em; font-size:13px}
.f-chat-composer input,.f-chat-composer select,.f-chat-composer textarea { outline-offset:2px; accent-color:var(--acc)}
.f-chat-composer :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-chat-composer button:disabled { opacity:.55; cursor:default}
.f-chat-composer { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-chat-composer strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-chat-composer button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-chat-composer button:hover { filter:brightness(1.15); translate:0 -1px}
.f-chat-composer :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-chat-composer input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-chat-composer input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-chat-composer input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-chat-composer small { color:#b0b0bc}
.f-chat-composer section { justify-content:start; color:#ddd; letter-spacing:-.015em}
.f-chat-composer button { background:#c9bdff; color:#281e40}
.f-chat-composer { border-radius:19px; background:radial-gradient(ellipse at top left,#342c47,#1b1b20 77%)}
.f-chat-composer section { font-size:17px; letter-spacing:-.04em; gap:10px}
.f-chat-composer section svg { flex-shrink:0; color:#d5c0ff}
.f-chat-composer form { position:relative; align-items:center}
.f-chat-composer form input[name=body] { height:57px; border-radius:16px; padding-right:49px}
.f-chat-composer form button { position:absolute; right:9px; padding:9px; border-radius:50%}
.f-chat-composer { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-chat-composer :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-chat-composer { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-chat-composer small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-chat-composer strong { letter-spacing:-.045em; font-weight:520}
.f-chat-composer b { font-weight:550}
.f-chat-composer input { accent-color:var(--acc)}
.f-chat-composer :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-chat-composer :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-chat-composer :is(input,textarea)::placeholder { color:#898f8c}
.f-chat-composer :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-chat-composer button { border-radius:8px; box-shadow:none}
.f-chat-composer button:hover { filter:brightness(1.16)}
.f-chat-composer input[type=checkbox] { accent-color:var(--acc)}
.f-chat-composer section svg { color:var(--acc)}
.f-chat-composer>section>small { font:10.5px var(--mono)}
.f-chat-composer>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-chat-composer>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-chat-composer>section:first-of-type>svg { color:var(--acc)}
.f-chat-composer form { background:#111; border-radius:10px; border:1px solid var(--ln2)}
.f-chat-composer form button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-chat-composer form input { background:transparent; border:none}
 @media(prefers-reduced-motion:reduce) { .f-chat-composer,.f-chat-composer * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Identicon address="Agent" size={26} />
        {v}
      </section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          let text = e.target.body.value;
          set(text);
          onSend?.(text);
          e.target.reset();
        }}
      >
        <input required name="body" placeholder="Message…" />
        <button aria-label="Send">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
