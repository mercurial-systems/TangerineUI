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
const CodeXml = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 8h18M9.5 11.5 7 14l2.5 2.5M14.5 11.5 17 14l-2.5 2.5M13 11l-2 6" />
  </BridleIcon>
);

export default function CodeBlock({
  language = "JavaScript",
  code = "const reply = await ask({\n  prompt: input,\n  stream: true\n})",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-code-block">
      <style>{`
.f-code-block { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-code-block * { box-sizing:border-box}
 .f-code-block :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-code-block button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-code-block button:active { scale:.96}
 .f-code-block { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-code-block :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-code-block button:disabled { opacity:.48; cursor:default}
.f-code-block { --acc:#91dafa}
.f-code-block { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-code-block section,.f-code-block header,.f-code-block form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-code-block section b { margin-right:auto; font-weight:550}

.f-code-block small { color:#aaaab5; font-size:12px}

.f-code-block svg { width:17px; height:17px; color:var(--acc)}

.f-code-block button,.f-code-block a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-code-block button:hover,.f-code-block a:hover { background:#ffffff20}

.f-code-block button:disabled { opacity:.5}

.f-code-block button[aria-pressed=true],.f-code-block button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-code-block input,.f-code-block textarea,.f-code-block select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-code-block p,.f-code-block pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-code-block summary { cursor:pointer}

.f-code-block progress { width:100%; accent-color:#ff7941; height:9px}

.f-code-block article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-code-block input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-code-block { letter-spacing:-.015em}
.f-code-block section b { font-weight:560}
.f-code-block small { font-size:11.5px}
.f-code-block section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-code-block pre { padding:4px; background:none; color:#c3b3ff}
.f-code-block { background:#12131a; padding:0; gap:0; overflow:hidden}
.f-code-block section { background:#1c1e27; padding:11px 16px}
.f-code-block article { background:transparent; padding:17px 12px; max-height:164px}
.f-code-block pre { padding:0; font:12px/1.75 monospace; border-radius:0; overflow:auto; text-align:left}
.f-code-block pre span { display:inline-block; margin-right:13px; color:#60647a; user-select:none}
.f-code-block pre i { font-style:normal; color:#83dbc6}
.f-code-block { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-code-block :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-code-block { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-code-block small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-code-block strong { letter-spacing:-.045em; font-weight:520}
.f-code-block b { font-weight:550}
.f-code-block input { accent-color:var(--acc)}
.f-code-block :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-code-block :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-code-block :is(input,textarea)::placeholder { color:#898f8c}
.f-code-block :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-code-block button { border-radius:8px; box-shadow:none}
.f-code-block button:hover { filter:brightness(1.16)}
.f-code-block input[type=checkbox] { accent-color:var(--acc)}
.f-code-block section svg { color:var(--acc)}
.f-code-block>section>small { font:10.5px var(--mono)}
.f-code-block>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-code-block>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-code-block>section:first-of-type>svg { color:var(--acc)}
.f-code-block pre,.f-code-block article { background:#0c0e0e; font:12px/1.65 var(--mono); border-radius:8px}
.f-code-block pre { color:#c3d3cc}
.f-code-block section button { border:1px solid var(--ln2); background:transparent}
.f-code-block { padding:13px}
.f-code-block section b { font:12px var(--mono)}
.f-code-block pre { border-left:1px solid var(--ln2); padding:10px}
 @media(prefers-reduced-motion:reduce) { .f-code-block,.f-code-block * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <CodeXml />
        <b>{language}</b>
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            set(1);
            setTimeout(() => set(0), 1500);
          }}
        >
          {v ? "Copied" : "Copy"}
        </button>
      </section>
      <article>
        <pre>
          {code.split("\n").map((line, i) => (
            <div key={i}>
              <span>{i + 1}</span>
              {line
                .split(/(const|await|true|false|return|let)/g)
                .map((x, j) => (j % 2 ? <i key={j}>{x}</i> : x))}
            </div>
          ))}
        </pre>
      </article>
    </div>
  );
}
