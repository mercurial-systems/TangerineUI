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
const ArrowUp = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20V5M6 11l6-6 6 6" />
  </BridleIcon>
);

export default function BackToTop({ target = globalThis.window } = {}) {
  return (
    <div className="f-back-to-top">
      <style>{`
.f-back-to-top { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-back-to-top * { box-sizing:border-box}
 .f-back-to-top :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-back-to-top button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-back-to-top button:active { scale:.96}
 .f-back-to-top { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-back-to-top :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-back-to-top button:disabled { opacity:.48; cursor:default}
.f-back-to-top { --acc:#ff793e}
.f-back-to-top button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-back-to-top button { border-radius:50%; padding:14px}
.f-back-to-top button { background:linear-gradient(#36363c,#1c1c21); border:1px solid #ffffff35; box-shadow:0 7px 14px #0004,0 0 0 5px #ffffff06; padding:18px}
.f-back-to-top button:hover { translate:0 -5px}
.f-back-to-top { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-back-to-top :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-back-to-top button { background:#090909; color:var(--acc); box-shadow:none; border:1px solid var(--ln3); border-radius:10px}
.f-back-to-top button:hover svg { translate:0 -3px}
.f-back-to-top svg { border-top:1px solid; transition:.25s}
 @media(prefers-reduced-motion:reduce) { .f-back-to-top,.f-back-to-top * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        aria-label="Scroll to top"
        onClick={() => target.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp />
      </button>
    </div>
  );
}
