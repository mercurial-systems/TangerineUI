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
const Receipt = (props) => (
  <BridleIcon {...props}>
    <path d="M5 3l1.75 1.2L8.5 3l1.75 1.2L12 3l1.75 1.2L15.5 3l1.75 1.2L19 3v18l-1.75-1.2L15.5 21l-1.75-1.2L12 21l-1.75-1.2L8.5 21l-1.75-1.2L5 21ZM8.5 8.5h7M8.5 12h7M8.5 15.5h4M14 15.5h1.5" />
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

export default function RunReceipt({
  input = 12400,
  output = 830,
  inRate = 1,
  outRate = 4,
} = {}) {
  return (
    <div className="f-run-receipt">
      <style>{`
.f-run-receipt { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-run-receipt * { box-sizing:border-box}
 .f-run-receipt :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-run-receipt button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-run-receipt button:active { scale:.96}
 .f-run-receipt { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-run-receipt :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-run-receipt button:disabled { opacity:.48; cursor:default}
.f-run-receipt .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-run-receipt .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-run-receipt { --acc:#ff793e}
.f-run-receipt { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-run-receipt section,.f-run-receipt header,.f-run-receipt form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-run-receipt section b { margin-right:auto; font-weight:550}

.f-run-receipt small { color:#aaaab5; font-size:12px}

.f-run-receipt svg { width:17px; height:17px; color:var(--acc)}

.f-run-receipt button,.f-run-receipt a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-run-receipt button:hover,.f-run-receipt a:hover { background:#ffffff20}

.f-run-receipt button:disabled { opacity:.5}

.f-run-receipt button[aria-pressed=true],.f-run-receipt button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-run-receipt input,.f-run-receipt textarea,.f-run-receipt select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-run-receipt p,.f-run-receipt pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-run-receipt summary { cursor:pointer}

.f-run-receipt progress { width:100%; accent-color:#ff7941; height:9px}

.f-run-receipt article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-run-receipt input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-run-receipt { letter-spacing:-.015em}
.f-run-receipt section b { font-weight:560}
.f-run-receipt small { font-size:11.5px}
.f-run-receipt section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-run-receipt { background:#161619; gap:13px; font:13px monospace; border-radius:14px}
.f-run-receipt section:first-of-type { padding-bottom:14px; border-bottom:1px dashed #ffffff28}
.f-run-receipt section:last-child { border-top:1px dashed #ffffff35; padding-top:14px; color:#7ae2b2; font-size:17px}
.f-run-receipt section b { font:13px system-ui; color:#c0bfc8}
.f-run-receipt { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-run-receipt :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-run-receipt { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-run-receipt small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-run-receipt strong { letter-spacing:-.045em; font-weight:520}
.f-run-receipt b { font-weight:550}
.f-run-receipt input { accent-color:var(--acc)}
.f-run-receipt :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-run-receipt :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-run-receipt :is(input,textarea)::placeholder { color:#898f8c}
.f-run-receipt :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-run-receipt button { border-radius:8px; box-shadow:none}
.f-run-receipt button:hover { filter:brightness(1.16)}
.f-run-receipt input[type=checkbox] { accent-color:var(--acc)}
.f-run-receipt section svg { color:var(--acc)}
.f-run-receipt>section>small { font:10.5px var(--mono)}
.f-run-receipt>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-run-receipt>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-run-receipt>section:first-of-type>svg { color:var(--acc)}
.f-run-receipt section+section { font:12px var(--mono); color:var(--t4)}
.f-run-receipt section:last-child { color:var(--heat); border-top:1px dashed var(--ln3); padding-top:14px}
 @media(prefers-reduced-motion:reduce) { .f-run-receipt,.f-run-receipt * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Receipt />
        <b>Run receipt</b>
      </section>
      <Meter color="var(--heat)" v={input / Math.max(1, input + output)} />
      <section>
        <b>Input</b>
        {input} tokens
      </section>
      <section>
        <b>Output</b>
        {output} tokens
      </section>
      <section>
        <b>Estimated cost</b>$
        {((input * inRate + output * outRate) / 1000000).toFixed(5)}
      </section>
    </div>
  );
}
