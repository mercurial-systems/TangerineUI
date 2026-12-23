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
function Wrench(props) {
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
          d="M18.5 14.3Q19.4 16.6 21.7 17.5Q19.4 18.4 18.5 20.7Q17.6 18.4 15.3 17.5Q17.6 16.6 18.5 14.3Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M14 3.2a5 5 0 0 0-4.6 6.6l-6 6a2 2 0 0 0 2.8 2.8l6-6a5 5 0 0 0 6.6-4.6l-2.6 2.6-2.8-.4-.4-2.8Z" />
      </g>
      <path d="M18.5 14.3Q19.4 16.6 21.7 17.5Q19.4 18.4 18.5 20.7Q17.6 18.4 15.3 17.5Q17.6 16.6 18.5 14.3Z" />
    </BridleIcon>
  );
}

export default function ToolApproval({
  tool = "search_notes",
  query = "Design tokens",
  onApprove,
} = {}) {
  const [v, set] = useState(query),
    [approved, mark] = useState(null);
  return (
    <div className="f-tool-approval">
      <style>{`
.f-tool-approval { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tool-approval * { box-sizing:border-box}
 .f-tool-approval :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tool-approval button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tool-approval button:active { scale:.96}
 .f-tool-approval { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tool-approval :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tool-approval button:disabled { opacity:.48; cursor:default}
.f-tool-approval { --acc:#9ee1c8}
.f-tool-approval { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-tool-approval section,.f-tool-approval header,.f-tool-approval form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-tool-approval section b { margin-right:auto; font-weight:550}

.f-tool-approval small { color:#aaaab5; font-size:12px}

.f-tool-approval svg { width:17px; height:17px; color:var(--acc)}

.f-tool-approval button,.f-tool-approval a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-tool-approval button:hover,.f-tool-approval a:hover { background:#ffffff20}

.f-tool-approval button:disabled { opacity:.5}

.f-tool-approval button[aria-pressed=true],.f-tool-approval button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-tool-approval input,.f-tool-approval textarea,.f-tool-approval select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-tool-approval p,.f-tool-approval pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-tool-approval summary { cursor:pointer}

.f-tool-approval progress { width:100%; accent-color:#ff7941; height:9px}

.f-tool-approval article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-tool-approval input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-tool-approval { letter-spacing:-.015em}
.f-tool-approval section b { font-weight:560}
.f-tool-approval small { font-size:11.5px}
.f-tool-approval section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-tool-approval { gap:15px}
.f-tool-approval section { font:13px monospace}
.f-tool-approval section:after { content:"TOOL"; font:10px monospace; color:#999}
.f-tool-approval input { font:13px monospace; color:#edc5ab; padding:13px 12px}
.f-tool-approval button { background:#e5e2f1; color:#24212a; font-weight:600}
.f-tool-approval button:hover { background:white}
.f-tool-approval { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-tool-approval :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-tool-approval { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-tool-approval small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-tool-approval strong { letter-spacing:-.045em; font-weight:520}
.f-tool-approval b { font-weight:550}
.f-tool-approval input { accent-color:var(--acc)}
.f-tool-approval :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-tool-approval :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-tool-approval :is(input,textarea)::placeholder { color:#898f8c}
.f-tool-approval :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-tool-approval button { border-radius:8px; box-shadow:none}
.f-tool-approval button:hover { filter:brightness(1.16)}
.f-tool-approval input[type=checkbox] { accent-color:var(--acc)}
.f-tool-approval section svg { color:var(--acc)}
.f-tool-approval>section>small { font:10.5px var(--mono)}
.f-tool-approval>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-tool-approval>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-tool-approval>section:first-of-type>svg { color:var(--acc)}
.f-tool-approval>button:last-of-type,.f-tool-approval form button[type=submit] { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-tool-approval input { font:13px var(--mono)}
.f-tool-approval>section b { font-family:var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-tool-approval,.f-tool-approval * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Wrench />
        <b>{tool}</b>
      </section>
      <input
        aria-label="Tool input"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <button
        onClick={() => {
          onApprove?.(v);
          mark(v);
        }}
      >
        {approved === v ? "Approved" : "Approve edited input"}
      </button>
    </div>
  );
}
