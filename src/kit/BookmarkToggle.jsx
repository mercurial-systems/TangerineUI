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
const Bookmark = (props) => (
  <BridleIcon {...props}>
    <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4.5L6 21ZM12 6.6Q12.9 8.9 15.2 9.8Q12.9 10.7 12 13Q11.1 10.7 8.8 9.8Q11.1 8.9 12 6.6Z" />
  </BridleIcon>
);

export default function BookmarkToggle({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-bookmark-toggle">
      <style>{`
.f-bookmark-toggle { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-bookmark-toggle * { box-sizing:border-box}
 .f-bookmark-toggle :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-bookmark-toggle button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-bookmark-toggle button:active { scale:.96}
 .f-bookmark-toggle { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-bookmark-toggle :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-bookmark-toggle button:disabled { opacity:.48; cursor:default}
.f-bookmark-toggle { --acc:#bdd4ff}
.f-bookmark-toggle button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-bookmark-toggle button:hover { border-color:#ffffff60; background:#181919}
.f-bookmark-toggle button svg { width:17px; height:17px; transition:.3s}
.f-bookmark-toggle button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-bookmark-toggle button svg { box-sizing:content-box; padding-right:11px; border-right:1px solid var(--ln3)}
.f-bookmark-toggle button { color:var(--acc); border-radius:8px}
.f-bookmark-toggle button[aria-pressed=true] svg { border-color:#0003}
 @media(prefers-reduced-motion:reduce) { .f-bookmark-toggle,.f-bookmark-toggle * { animation:none!important; transition:none!important}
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
          <Bookmark size={19} fill="currentColor" />
        ) : (
          <Bookmark size={19} />
        )}
        {v ? "Saved" : "Save"}
      </button>
    </div>
  );
}
