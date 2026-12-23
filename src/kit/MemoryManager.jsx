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
function Brain(props) {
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
          d="M17.1 10.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}2`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M12 4.5a3 3 0 0 0-5.5 1.2A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 1 5.5 3.5 3.5 0 0 0 4 4 3 3 0 0 0 3-1Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M12 7.5h3l2 2M12 12h5M12 16.5h3l2-2" />
      </g>
      <g mask={`url(#${id}2)`}>
        <path d="M17.1 10.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" />
      </g>
      <path d="M17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" />
    </BridleIcon>
  );
}
const Trash2 = (props) => (
  <BridleIcon {...props}>
    <path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6M3.5 6h17M5.5 8.5h13l-1 11a2 2 0 0 1-2 1.8h-7a2 2 0 0 1-2-1.8ZM10 12v5.5M14 12v5.5" />
  </BridleIcon>
);

export default function MemoryManager({
  items = ["Use concise answers", "Prefer TypeScript"],
  onForget,
} = {}) {
  const [v, set] = useState(items);
  return (
    <div className="f-memory-manager">
      <style>{`
.f-memory-manager { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-memory-manager * { box-sizing:border-box}
 .f-memory-manager :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-memory-manager button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-memory-manager button:active { scale:.96}
 .f-memory-manager { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-memory-manager :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-memory-manager button:disabled { opacity:.48; cursor:default}
.f-memory-manager { --acc:#bdd4ff}
.f-memory-manager { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-memory-manager section,.f-memory-manager header,.f-memory-manager form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-memory-manager section b { margin-right:auto; font-weight:550}

.f-memory-manager small { color:#aaaab5; font-size:12px}

.f-memory-manager svg { width:17px; height:17px; color:var(--acc)}

.f-memory-manager button,.f-memory-manager a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-memory-manager button:hover,.f-memory-manager a:hover { background:#ffffff20}

.f-memory-manager button:disabled { opacity:.5}

.f-memory-manager button[aria-pressed=true],.f-memory-manager button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-memory-manager input,.f-memory-manager textarea,.f-memory-manager select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-memory-manager p,.f-memory-manager pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-memory-manager summary { cursor:pointer}

.f-memory-manager progress { width:100%; accent-color:#ff7941; height:9px}

.f-memory-manager article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-memory-manager input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-memory-manager { letter-spacing:-.015em}
.f-memory-manager section b { font-weight:560}
.f-memory-manager small { font-size:11.5px}
.f-memory-manager section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-memory-manager section+section { padding-top:10px; border-top:1px solid #ffffff12}
.f-memory-manager section+section b { font-size:13px; font-weight:450}
.f-memory-manager button { border:none; background:none; padding:6px}
.f-memory-manager button svg { color:#999}
.f-memory-manager button:hover svg { color:#ffa296}
.f-memory-manager section+section:before { content:""; height:7px; width:7px; border-radius:50%; background:#d0adfa}
.f-memory-manager { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-memory-manager :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-memory-manager { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-memory-manager small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-memory-manager strong { letter-spacing:-.045em; font-weight:520}
.f-memory-manager b { font-weight:550}
.f-memory-manager input { accent-color:var(--acc)}
.f-memory-manager :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-memory-manager :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-memory-manager :is(input,textarea)::placeholder { color:#898f8c}
.f-memory-manager :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-memory-manager button { border-radius:8px; box-shadow:none}
.f-memory-manager button:hover { filter:brightness(1.16)}
.f-memory-manager input[type=checkbox] { accent-color:var(--acc)}
.f-memory-manager section svg { color:var(--acc)}
.f-memory-manager>section>small { font:10.5px var(--mono)}
.f-memory-manager>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-memory-manager>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-memory-manager>section:first-of-type>svg { color:var(--acc)}
.f-memory-manager section+section { border-bottom:1px solid var(--ln); padding:7px 0}
.f-memory-manager section button:hover svg { color:var(--red)}
 @media(prefers-reduced-motion:reduce) { .f-memory-manager,.f-memory-manager * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Brain />
        <b>Saved preferences</b>
        <small>{v.length}</small>
      </section>
      {v.map((x, i) => (
        <section key={i}>
          <b>{x}</b>
          <button
            aria-label="Forget"
            onClick={() => {
              set(v.filter((_, j) => i !== j));
              onForget?.(x);
            }}
          >
            <Trash2 />
          </button>
        </section>
      ))}
      {!v.length && <button onClick={() => set(items)}>Restore</button>}
    </div>
  );
}
