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
function Cable(props) {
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
          d="M18.5 14.5h2a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-2a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M4.5 2.5h2a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-2a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M5.5 9.5v4a3.5 3.5 0 0 0 7 0v-3a3.5 3.5 0 0 1 7 0v4" />
      </g>
      <path d="M18.5 14.5h2a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-2a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5Z" />
    </BridleIcon>
  );
}
const CalendarDays = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 9.5h18M8 3v3M16 3v3" />
    <path d="M7.5 13.5h.01" strokeWidth="1.8" />
    <path d="M10.5 13.5h.01" strokeWidth="1.8" />
    <path d="M7.5 17h.01" strokeWidth="1.8" />
    <path d="M10.5 17h.01" strokeWidth="1.8" />
    <path d="M14.5 12.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1Z" />
  </BridleIcon>
);
function Files(props) {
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
          d="M6.2 6.5h7.6a2.2 2.2 0 0 1 2.2 2.2v10.1a2.2 2.2 0 0 1 -2.2 2.2h-7.6a2.2 2.2 0 0 1 -2.2 -2.2v-10.1a2.2 2.2 0 0 1 2.2 -2.2Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M7.5 3.5H16a3 3 0 0 1 3 3V17" />
      </g>
      <path d="M6.2 6.5h7.6a2.2 2.2 0 0 1 2.2 2.2v10.1a2.2 2.2 0 0 1 -2.2 2.2h-7.6a2.2 2.2 0 0 1 -2.2 -2.2v-10.1a2.2 2.2 0 0 1 2.2 -2.2ZM7 11h6M7 14h6M7 17h4" />
    </BridleIcon>
  );
}

export default function ConnectorList({
  items = ["Documents", "Calendar"],
  onToggle,
} = {}) {
  const [v, set] = useState([]);
  return (
    <div className="f-connector-list">
      <style>{`
.f-connector-list { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-connector-list * { box-sizing:border-box}
 .f-connector-list :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-connector-list button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-connector-list button:active { scale:.96}
 .f-connector-list { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-connector-list :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-connector-list button:disabled { opacity:.48; cursor:default}
.f-connector-list { --acc:#9ee1c8}
.f-connector-list { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-connector-list section,.f-connector-list header,.f-connector-list form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-connector-list section b { margin-right:auto; font-weight:550}

.f-connector-list small { color:#aaaab5; font-size:12px}

.f-connector-list svg { width:17px; height:17px; color:var(--acc)}

.f-connector-list button,.f-connector-list a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-connector-list button:hover,.f-connector-list a:hover { background:#ffffff20}

.f-connector-list button:disabled { opacity:.5}

.f-connector-list button[aria-pressed=true],.f-connector-list button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-connector-list input,.f-connector-list textarea,.f-connector-list select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-connector-list p,.f-connector-list pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-connector-list summary { cursor:pointer}

.f-connector-list progress { width:100%; accent-color:#ff7941; height:9px}

.f-connector-list article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-connector-list input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-connector-list { letter-spacing:-.015em}
.f-connector-list section b { font-weight:560}
.f-connector-list small { font-size:11.5px}
.f-connector-list section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-connector-list section+section { border-top:1px solid #ffffff12; padding-top:14px}
.f-connector-list section+section>svg { height:33px; width:33px; border-radius:10px; padding:8px; background:#262e42; color:#9dbfff}
.f-connector-list section:last-child>svg { background:#412c26; color:#ffc192}
.f-connector-list button[aria-pressed=true] { background:#224031; color:#83e4b2}
.f-connector-list { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-connector-list :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-connector-list { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-connector-list small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-connector-list strong { letter-spacing:-.045em; font-weight:520}
.f-connector-list b { font-weight:550}
.f-connector-list input { accent-color:var(--acc)}
.f-connector-list :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-connector-list :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-connector-list :is(input,textarea)::placeholder { color:#898f8c}
.f-connector-list :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-connector-list button { border-radius:8px; box-shadow:none}
.f-connector-list button:hover { filter:brightness(1.16)}
.f-connector-list input[type=checkbox] { accent-color:var(--acc)}
.f-connector-list section svg { color:var(--acc)}
.f-connector-list>section>small { font:10.5px var(--mono)}
.f-connector-list>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-connector-list>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-connector-list>section:first-of-type>svg { color:var(--acc)}
.f-connector-list section+section { padding:9px 0; border-bottom:1px solid var(--ln)}
.f-connector-list section button { font:12px var(--mono); border:1px solid var(--ln2)}
.f-connector-list button[aria-pressed=true] { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-connector-list,.f-connector-list * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Cable />
        <b>Tool connections</b>
      </section>
      {items.map((x, i) => (
        <section key={x}>
          {i ? <CalendarDays /> : <Files />}
          <b>{x}</b>
          <button
            aria-pressed={v.includes(x)}
            onClick={() => {
              set(v.includes(x) ? v.filter((t) => t !== x) : [...v, x]);
              onToggle?.(x, !v.includes(x));
            }}
          >
            {v.includes(x) ? "Enabled" : "Enable"}
          </button>
        </section>
      ))}
    </div>
  );
}
