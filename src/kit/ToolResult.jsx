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
const Terminal = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM7 10l3 2.5L7 15M12 15h5" />
  </BridleIcon>
);

export default function ToolResult({
  tool = "lookup",
  elapsed = 228,
  result = { matches: 12, status: "ok" },
} = {}) {
  return (
    <div className="f-tool-result">
      <style>{`
.f-tool-result { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tool-result * { box-sizing:border-box}
 .f-tool-result :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tool-result button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tool-result button:active { scale:.96}
 .f-tool-result { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tool-result :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tool-result button:disabled { opacity:.48; cursor:default}
.f-tool-result { --acc:#91dafa}
.f-tool-result { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-tool-result section,.f-tool-result header,.f-tool-result form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-tool-result section b { margin-right:auto; font-weight:550}

.f-tool-result small { color:#aaaab5; font-size:12px}

.f-tool-result svg { width:17px; height:17px; color:var(--acc)}

.f-tool-result button,.f-tool-result a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-tool-result button:hover,.f-tool-result a:hover { background:#ffffff20}

.f-tool-result button:disabled { opacity:.5}

.f-tool-result button[aria-pressed=true],.f-tool-result button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-tool-result input,.f-tool-result textarea,.f-tool-result select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-tool-result p,.f-tool-result pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-tool-result summary { cursor:pointer}

.f-tool-result progress { width:100%; accent-color:#ff7941; height:9px}

.f-tool-result article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-tool-result input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-tool-result { letter-spacing:-.015em}
.f-tool-result section b { font-weight:560}
.f-tool-result small { font-size:11.5px}
.f-tool-result section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-tool-result article { margin-top:10px}
.f-tool-result pre { background:none; padding:0; color:#97edc0}
.f-tool-result { background:#131615; gap:15px}
.f-tool-result section small { color:#8fe6b4; background:#7aeeaf12; border-radius:13px; padding:4px 10px}
.f-tool-result section svg { color:#92edbb}
.f-tool-result summary { font:12px monospace; color:#c8d8ce}
.f-tool-result article { padding:11px; border:1px solid #ffffff10; max-height:130px}
.f-tool-result pre { font:12px/1.6 monospace}
.f-tool-result { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-tool-result :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-tool-result { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-tool-result small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-tool-result strong { letter-spacing:-.045em; font-weight:520}
.f-tool-result b { font-weight:550}
.f-tool-result input { accent-color:var(--acc)}
.f-tool-result :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-tool-result :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-tool-result :is(input,textarea)::placeholder { color:#898f8c}
.f-tool-result :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-tool-result button { border-radius:8px; box-shadow:none}
.f-tool-result button:hover { filter:brightness(1.16)}
.f-tool-result input[type=checkbox] { accent-color:var(--acc)}
.f-tool-result section svg { color:var(--acc)}
.f-tool-result>section>small { font:10.5px var(--mono)}
.f-tool-result>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-tool-result>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-tool-result>section:first-of-type>svg { color:var(--acc)}
.f-tool-result pre,.f-tool-result article { background:#0c0e0e; font:12px/1.65 var(--mono); border-radius:8px}
.f-tool-result pre { color:#c3d3cc}
.f-tool-result section button { border:1px solid var(--ln2); background:transparent}
.f-tool-result summary { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-tool-result section b { font-family:var(--mono)}
.f-tool-result section small { color:var(--ice); border:1px solid var(--ln2)}
 @media(prefers-reduced-motion:reduce) { .f-tool-result,.f-tool-result * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Terminal />
        <b>{tool}</b>
        <small>{elapsed} ms</small>
      </section>
      <details open>
        <summary>Output</summary>
        <article>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </article>
      </details>
    </div>
  );
}
