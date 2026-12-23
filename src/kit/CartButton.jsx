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
const ShoppingBag = (props) => (
  <BridleIcon {...props}>
    <path d="M5 8h14l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5ZM9 10.5V6.5a3 3 0 0 1 6 0v4M9.8 15.5a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0Z" />
  </BridleIcon>
);

export default function CartButton({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-cart-button">
      <style>{`
.f-cart-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-cart-button * { box-sizing:border-box}
 .f-cart-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-cart-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-cart-button button:active { scale:.96}
 .f-cart-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-cart-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-cart-button button:disabled { opacity:.48; cursor:default}
.f-cart-button { --acc:#ff995b}
.f-cart-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-cart-button button:hover { border-color:#ffffff60; background:#181919}
.f-cart-button button svg { width:17px; height:17px; transition:.3s}
.f-cart-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-cart-button button { background:#ff985f; color:#241205; border-radius:8px}
.f-cart-button button svg { padding:6px; background:#0001; box-sizing:content-box; border-radius:6px}
 @media(prefers-reduced-motion:reduce) { .f-cart-button,.f-cart-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-pressed={!!v}
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? (
          <Check size={19} />
        ) : (
          <ShoppingBag size={19} />
        )}
        {v ? "Remove" : "Add to bag"}
      </button>
    </div>
  );
}
