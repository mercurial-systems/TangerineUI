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
const ReceiptText = (props) => (
  <BridleIcon {...props}>
    <path d="M5 3l1.75 1.2L8.5 3l1.75 1.2L12 3l1.75 1.2L15.5 3l1.75 1.2L19 3v18l-1.75-1.2L15.5 21l-1.75-1.2L12 21l-1.75-1.2L8.5 21l-1.75-1.2L5 21ZM8.5 8.5h7M8.5 12h7M8.5 15.5h4M14 15.5h1.5" />
  </BridleIcon>
);

export default function Receipt({
  items = [
    ["Espresso", 4],
    ["Croissant", 5],
  ],
} = {}) {
  return (
    <div className="f-receipt">
      <style>{`
.f-receipt { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-receipt * { box-sizing:border-box}
 .f-receipt :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-receipt button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-receipt button:active { scale:.96}
 .f-receipt { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-receipt :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-receipt button:disabled { opacity:.48; cursor:default}
.f-receipt { --acc:#ff793e}
.f-receipt { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-receipt small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-receipt strong { letter-spacing:-.045em; font-weight:520}
.f-receipt b { font-weight:550}
.f-receipt input { accent-color:var(--acc)}
.f-receipt { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-receipt section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-receipt a { color:var(--tx); text-decoration:none}
.f-receipt a:hover { color:var(--acc)}
.f-receipt strong { font-size:24px}
.f-receipt img { object-fit:cover; width:100%; border-radius:7px}
.f-receipt { font-family:var(--mono); border-radius:6px; width:246px}
.f-receipt section:first-child { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-receipt hr { border:0; border-bottom:1px dashed #ffffff35; width:100%; margin:0}
.f-receipt section:last-child b { font-size:21px; color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-receipt,.f-receipt * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        RECEIPT
        <ReceiptText size={17} />
      </section>
      {items.map(([name, price]) => (
        <section key={name}>
          {name}
          <b>${price}</b>
        </section>
      ))}
      <hr />
      <section>
        Total <b>${items.reduce((s, x) => s + x[1], 0)}</b>
      </section>
    </div>
  );
}
