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
const ListChecks = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 6.5 5 8l3-3M3.5 12.5 5 14l3-3M4.7 16.5h2.1a1.2 1.2 0 0 1 1.2 1.2v2.1a1.2 1.2 0 0 1 -1.2 1.2h-2.1a1.2 1.2 0 0 1 -1.2 -1.2v-2.1a1.2 1.2 0 0 1 1.2 -1.2ZM11 6.5h9M11 12.5h9M11 18.75h9" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function TaskList({
  tasks = ["Sketch ideas", "Review prototype", "Publish"],
  onChange,
} = {}) {
  const [v, set] = useState([]);
  return (
    <div className="f-task-list">
      <style>{`
.f-task-list { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-task-list * { box-sizing:border-box}
 .f-task-list :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-task-list button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-task-list button:active { scale:.96}
 .f-task-list { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-task-list :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-task-list button:disabled { opacity:.48; cursor:default}
.f-task-list .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-task-list .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-task-list { --acc:#9ee1c8}
.f-task-list { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-task-list { flex-direction:column; align-items:stretch}
.f-task-list strong { font-size:23px; letter-spacing:-.04em}
.f-task-list small { color:#b0b1bc}
.f-task-list section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-task-list p { margin:0}
.f-task-list a { color:#8ab3ff}
.f-task-list img { width:100%; object-fit:cover; border-radius:10px}
.f-task-list label:has(:checked) { text-decoration:line-through; color:#888}
.f-task-list { letter-spacing:-.018em; font-size:13px}
.f-task-list input,.f-task-list select,.f-task-list textarea { outline-offset:2px; accent-color:var(--acc)}
.f-task-list :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-task-list button:disabled { opacity:.55; cursor:default}
.f-task-list { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-task-list strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-task-list button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-task-list button:hover { filter:brightness(1.15); translate:0 -1px}
.f-task-list :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-task-list input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-task-list input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-task-list input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-task-list small { color:#b0b0bc}
.f-task-list strong { font-size:16px; display:flex; align-items:center; gap:8px}
.f-task-list strong span { font:12px monospace; margin-left:auto; color:var(--acc)}
.f-task-list label { display:flex; align-items:center; gap:9px; cursor:pointer}
.f-task-list progress { height:5px; width:100%; appearance:none}
.f-task-list progress::-webkit-progress-bar { background:#333238; border-radius:5px}
.f-task-list progress::-webkit-progress-value { background:var(--acc); border-radius:5px; transition:.4s}
.f-task-list label { border-radius:7px; transition:.2s}
.f-task-list label:hover { color:#cbb5fe}
.f-task-list strong svg { color:#bca3ff}
.f-task-list { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-task-list :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-task-list { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-task-list small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-task-list strong { letter-spacing:-.045em; font-weight:520}
.f-task-list b { font-weight:550}
.f-task-list input { accent-color:var(--acc)}
.f-task-list :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-task-list :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-task-list :is(input,textarea)::placeholder { color:#898f8c}
.f-task-list :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-task-list button { border-radius:8px; box-shadow:none}
.f-task-list button:hover { filter:brightness(1.16)}
.f-task-list input[type=checkbox] { accent-color:var(--acc)}
.f-task-list section svg { color:var(--acc)}
.f-task-list>section>small { font:10.5px var(--mono)}
.f-task-list label { padding:6px 0; border-bottom:1px solid var(--ln)}
.f-task-list label:has(:checked) { color:var(--td)}
.f-task-list strong span { color:var(--acc); font:12px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-task-list,.f-task-list * { animation:none!important; transition:none!important}
}

`}</style>
      <strong>
        <ListChecks size={18} />
        Project checklist
        <span>
          {v.length} / {tasks.length}
        </span>
      </strong>
      <Meter v={v.length / Math.max(1, tasks.length)} />
      {tasks.map((t) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={v.includes(t)}
            onChange={() => {
              let next = v.includes(t) ? v.filter((x) => x !== t) : [...v, t];
              set(next);
              onChange?.(next);
            }}
          />
          {t}
        </label>
      ))}
    </div>
  );
}
