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
function Folder(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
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
          d="M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5v6a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2h7.4A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M7 7.5h10a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1Z" />
      </g>
      <path d="M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5v6a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
    </BridleIcon>
  );
}
const ChevronRight = (props) => (
  <BridleIcon {...props}>
    <path d="M9 6l6 6-6 6" />
  </BridleIcon>
);

export default function ProjectSearch({
  items = ["Brand identity", "Mobile app", "Landing page"],
  onSelect,
} = {}) {
  const [v, set] = useState("");
  return (
    <div className="f-project-search">
      <style>{`
.f-project-search { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-project-search * { box-sizing:border-box}
 .f-project-search :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-project-search button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-project-search button:active { scale:.96}
 .f-project-search { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-project-search :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-project-search button:disabled { opacity:.48; cursor:default}
.f-project-search { --acc:#bdd4ff}
.f-project-search { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-project-search { flex-direction:column; align-items:stretch}
.f-project-search strong { font-size:23px; letter-spacing:-.04em}
.f-project-search small { color:#b0b1bc}
.f-project-search section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-project-search p { margin:0}
.f-project-search a { color:#8ab3ff}
.f-project-search img { width:100%; object-fit:cover; border-radius:10px}
.f-project-search input,.f-project-search select,.f-project-search textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-project-search label { display:grid; gap:8px; width:100%}
.f-project-search button { text-align:left}
.f-project-search { letter-spacing:-.018em; font-size:13px}
.f-project-search input,.f-project-search select,.f-project-search textarea { outline-offset:2px; accent-color:var(--acc)}
.f-project-search :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-project-search button:disabled { opacity:.55; cursor:default}
.f-project-search { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-project-search strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-project-search button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-project-search button:hover { filter:brightness(1.15); translate:0 -1px}
.f-project-search :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-project-search input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-project-search input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-project-search input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-project-search small { color:#b0b0bc}
.f-project-search button { border:0; padding:9px 10px; color:#c7c6d0; display:flex; gap:10px; justify-content:flex-start}
.f-project-search button:hover { background:#ffffff0a; border-radius:8px}
.f-project-search { gap:5px}
.f-project-search { padding:13px}
.f-project-search button { padding:13px 10px; align-items:center}
.f-project-search button svg:first-child { color:#bcaff9}
.f-project-search button svg:last-child { margin-left:auto; width:15px; color:#aaa}
.f-project-search small { padding:16px}
.f-project-search { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-project-search :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-project-search { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-project-search small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-project-search strong { letter-spacing:-.045em; font-weight:520}
.f-project-search b { font-weight:550}
.f-project-search input { accent-color:var(--acc)}
.f-project-search :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-project-search :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-project-search :is(input,textarea)::placeholder { color:#898f8c}
.f-project-search :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-project-search button { border-radius:8px; box-shadow:none}
.f-project-search button:hover { filter:brightness(1.16)}
.f-project-search input[type=checkbox] { accent-color:var(--acc)}
.f-project-search section svg { color:var(--acc)}
.f-project-search>section>small { font:10.5px var(--mono)}
.f-project-search>button { border:1px solid var(--ln); background:#101111; border-radius:8px}
.f-project-search>button[aria-pressed=true] { background:#0d1915; border-color:var(--acc); color:var(--acc)}
.f-project-search>button:hover { border-color:var(--ln3)}
.f-project-search input { padding:12px; font:13px var(--mono)}
.f-project-search button svg { color:var(--ice)}
.f-project-search button { background:transparent; border-width:0 0 1px; border-radius:0}
 @media(prefers-reduced-motion:reduce) { .f-project-search,.f-project-search * { animation:none!important; transition:none!important}
}

`}</style>
      <input
        type="search"
        placeholder="Find projects…"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      {items
        .filter((x) => x.toLowerCase().includes(v.toLowerCase()))
        .map((x) => (
          <button
            key={x}
            onClick={() => {
              set(x);
              onSelect?.(x);
            }}
          >
            <Folder size={17} />
            {x}
            <ChevronRight />
          </button>
        ))}
      {!items.some((x) => x.toLowerCase().includes(v.toLowerCase())) && (
        <small>No matching projects</small>
      )}
    </div>
  );
}
