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

export default function TodoList({
  items = ["Parse request", "Select tools", "Review output"],
  onChange,
} = {}) {
  const [v, set] = useState([0]);
  return (
    <div className="f-todo-list">
      <style>{`
.f-todo-list { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-todo-list * { box-sizing:border-box}
 .f-todo-list :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-todo-list button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-todo-list button:active { scale:.96}
 .f-todo-list { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-todo-list :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-todo-list button:disabled { opacity:.48; cursor:default}
.f-todo-list .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-todo-list .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-todo-list { --acc:#9ee1c8}
.f-todo-list { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-todo-list section,.f-todo-list header,.f-todo-list form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-todo-list section b { margin-right:auto; font-weight:550}

.f-todo-list small { color:#aaaab5; font-size:12px}

.f-todo-list svg { width:17px; height:17px; color:var(--acc)}

.f-todo-list button,.f-todo-list a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-todo-list button:hover,.f-todo-list a:hover { background:#ffffff20}

.f-todo-list button:disabled { opacity:.5}

.f-todo-list button[aria-pressed=true],.f-todo-list button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-todo-list input,.f-todo-list textarea,.f-todo-list select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-todo-list p,.f-todo-list pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-todo-list summary { cursor:pointer}

.f-todo-list progress { width:100%; accent-color:#ff7941; height:9px}

.f-todo-list article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-todo-list input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-todo-list { letter-spacing:-.015em}
.f-todo-list section b { font-weight:560}
.f-todo-list small { font-size:11.5px}
.f-todo-list section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-todo-list label { display:flex; align-items:center; gap:10px}
.f-todo-list label:has(:checked) { color:#a4a4ad; text-decoration:line-through}
.f-todo-list input[type=checkbox] { appearance:none; display:grid; place-items:center; width:17px; height:17px; border:1px solid #ffffff35; padding:0; border-radius:50%; margin:0; cursor:pointer}
.f-todo-list input:checked { background:#85dfb9; color:#112c20}
.f-todo-list input:checked:after { content:"✓"; font-weight:bold; font-size:11px}
.f-todo-list section { padding-bottom:13px; border-bottom:1px solid #ffffff14}
.f-todo-list { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-todo-list :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-todo-list { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-todo-list small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-todo-list strong { letter-spacing:-.045em; font-weight:520}
.f-todo-list b { font-weight:550}
.f-todo-list input { accent-color:var(--acc)}
.f-todo-list :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-todo-list :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-todo-list :is(input,textarea)::placeholder { color:#898f8c}
.f-todo-list :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-todo-list button { border-radius:8px; box-shadow:none}
.f-todo-list button:hover { filter:brightness(1.16)}
.f-todo-list input[type=checkbox] { accent-color:var(--acc)}
.f-todo-list section svg { color:var(--acc)}
.f-todo-list>section>small { font:10.5px var(--mono)}
.f-todo-list>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-todo-list>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-todo-list>section:first-of-type>svg { color:var(--acc)}
.f-todo-list label { padding:3px 0}
.f-todo-list label:has(:checked) { color:var(--td)}
.f-todo-list section { font-family:var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-todo-list,.f-todo-list * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <ListChecks />
        <b>Agent plan</b>
        {v.length}/{items.length}
      </section>
      <Meter v={v.length / Math.max(1, items.length)} />
      {items.map((x, i) => (
        <label key={i}>
          <input
            type="checkbox"
            checked={v.includes(i)}
            onChange={() => {
              let n = v.includes(i) ? v.filter((k) => k !== i) : [...v, i];
              set(n);
              onChange?.(n);
            }}
          />
          {x}
        </label>
      ))}
    </div>
  );
}
