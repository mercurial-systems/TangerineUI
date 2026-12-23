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

export default function TagEditor({
  initial = ["Design", "React"],
  onChange,
} = {}) {
  const [v, set] = useState(initial);
  function change(x) {
    set(x);
    onChange?.(x);
  }
  return (
    <div className="f-tag-editor">
      <style>{`
.f-tag-editor { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tag-editor * { box-sizing:border-box}
 .f-tag-editor :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tag-editor button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tag-editor button:active { scale:.96}
 .f-tag-editor { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tag-editor :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tag-editor button:disabled { opacity:.48; cursor:default}
.f-tag-editor { --acc:#bdd4ff}
.f-tag-editor { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-tag-editor { flex-direction:column; align-items:stretch}
.f-tag-editor input,.f-tag-editor select,.f-tag-editor textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-tag-editor label { display:grid; gap:8px; width:100%}
.f-tag-editor section { display:flex; flex-wrap:wrap; gap:6px}
.f-tag-editor button { background:#313e57; padding:5px; border-radius:6px}
.f-tag-editor { letter-spacing:-.018em; font-size:13px}
.f-tag-editor input,.f-tag-editor select,.f-tag-editor textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-tag-editor :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-tag-editor button:disabled { opacity:.55; cursor:default}
.f-tag-editor { gap:15px}
.f-tag-editor button { display:flex; align-items:center; gap:8px; color:#c6b8fc; background:#373046; padding:6px 9px; border:1px solid #ad88fe26; border-radius:8px}
.f-tag-editor button:nth-child(even) { color:#91dec1; background:#203832; border-color:#6effca22}
.f-tag-editor input { background:none; border:none; padding:4px 0}
.f-tag-editor { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-tag-editor :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-tag-editor { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-tag-editor small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-tag-editor strong { letter-spacing:-.045em; font-weight:520}
.f-tag-editor b { font-weight:550}
.f-tag-editor input { accent-color:var(--acc)}
.f-tag-editor section { gap:5px}
.f-tag-editor section button { background:#10161a; border:1px solid #91dafa44; color:var(--ice); font:12px var(--mono); border-radius:6px}
.f-tag-editor input { border-top:1px solid var(--ln2); padding-top:11px}
 @media(prefers-reduced-motion:reduce) { .f-tag-editor,.f-tag-editor * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        {v.map((t) => (
          <button key={t} onClick={() => change(v.filter((x) => x !== t))}>
            {t}
            <X size={12} />
          </button>
        ))}
      </section>
      <input
        placeholder="Add a tag and press Enter"
        onKeyDown={(e) => {
          let t = e.target.value.trim();
          if (e.key === "Enter" && t) {
            e.preventDefault();
            change([...new Set([...v, t])]);
            e.target.value = "";
          }
        }}
      />
    </div>
  );
}
