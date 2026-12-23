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
const Lightbulb = (props) => (
  <BridleIcon {...props}>
    <path d="M12 3a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.7V17h6v-.5c0-.7.3-1.3.8-1.7A6.5 6.5 0 0 0 12 3ZM9.5 20h5M10.5 22h3M10.5 12.5 12 10.5l1.5 2M3.5 5.5l1.4 1M20.5 5.5l-1.4 1M2.5 11h1.5M20 11h1.5" />
  </BridleIcon>
);
const BookOpen = (props) => (
  <BridleIcon {...props}>
    <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2ZM4 20a2 2 0 0 0 2 2h13v-4M14 3v6l2-1.5 2 1.5V3Z" />
  </BridleIcon>
);
const ListTree = (props) => (
  <BridleIcon {...props}>
    <path d="M3.6 6.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM3.6 12a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM3.6 17.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM9 6.5h11M9 12h11M9 17.5h11" />
  </BridleIcon>
);
const ListChecks = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 6.5 5 8l3-3M3.5 12.5 5 14l3-3M4.7 16.5h2.1a1.2 1.2 0 0 1 1.2 1.2v2.1a1.2 1.2 0 0 1 -1.2 1.2h-2.1a1.2 1.2 0 0 1 -1.2 -1.2v-2.1a1.2 1.2 0 0 1 1.2 -1.2ZM11 6.5h9M11 12.5h9M11 18.75h9" />
  </BridleIcon>
);
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
  </BridleIcon>
);

export default function PromptSuggestions({
  items = ["Summarize my notes", "Generate an outline", "Find action items"],
  onSelect,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-prompt-suggestions">
      <style>{`
.f-prompt-suggestions { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-prompt-suggestions * { box-sizing:border-box}
 .f-prompt-suggestions :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-prompt-suggestions button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-prompt-suggestions button:active { scale:.96}
 .f-prompt-suggestions { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-prompt-suggestions :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-prompt-suggestions button:disabled { opacity:.48; cursor:default}
.f-prompt-suggestions { --acc:#bdd4ff}
.f-prompt-suggestions { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-prompt-suggestions section,.f-prompt-suggestions header,.f-prompt-suggestions form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-prompt-suggestions section b { margin-right:auto; font-weight:550}

.f-prompt-suggestions small { color:#aaaab5; font-size:12px}

.f-prompt-suggestions svg { width:17px; height:17px; color:var(--acc)}

.f-prompt-suggestions button,.f-prompt-suggestions a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-prompt-suggestions button:hover,.f-prompt-suggestions a:hover { background:#ffffff20}

.f-prompt-suggestions button:disabled { opacity:.5}

.f-prompt-suggestions button[aria-pressed=true],.f-prompt-suggestions button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-prompt-suggestions input,.f-prompt-suggestions textarea,.f-prompt-suggestions select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-prompt-suggestions p,.f-prompt-suggestions pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-prompt-suggestions summary { cursor:pointer}

.f-prompt-suggestions progress { width:100%; accent-color:#ff7941; height:9px}

.f-prompt-suggestions article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-prompt-suggestions input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-prompt-suggestions { letter-spacing:-.015em}
.f-prompt-suggestions section b { font-weight:560}
.f-prompt-suggestions small { font-size:11.5px}
.f-prompt-suggestions section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-prompt-suggestions button { justify-content:start; padding:12px; background:transparent; border:1px solid #ffffff15; border-radius:12px; text-align:left}
.f-prompt-suggestions button:hover { translate:3px}
.f-prompt-suggestions button svg:last-child { margin-left:auto; color:inherit}
.f-prompt-suggestions button[aria-pressed=true] svg { color:#211a32}
.f-prompt-suggestions { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-prompt-suggestions :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-prompt-suggestions { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-prompt-suggestions small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-prompt-suggestions strong { letter-spacing:-.045em; font-weight:520}
.f-prompt-suggestions b { font-weight:550}
.f-prompt-suggestions input { accent-color:var(--acc)}
.f-prompt-suggestions :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-prompt-suggestions :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-prompt-suggestions :is(input,textarea)::placeholder { color:#898f8c}
.f-prompt-suggestions :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-prompt-suggestions button { border-radius:8px; box-shadow:none}
.f-prompt-suggestions button:hover { filter:brightness(1.16)}
.f-prompt-suggestions input[type=checkbox] { accent-color:var(--acc)}
.f-prompt-suggestions section svg { color:var(--acc)}
.f-prompt-suggestions>section>small { font:10.5px var(--mono)}
.f-prompt-suggestions>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-prompt-suggestions>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-prompt-suggestions>section:first-of-type>svg { color:var(--acc)}
.f-prompt-suggestions>button { border:1px solid var(--ln); background:#101111; border-radius:8px}
.f-prompt-suggestions>button[aria-pressed=true] { background:#0d1915; border-color:var(--acc); color:var(--acc)}
.f-prompt-suggestions>button:hover { border-color:var(--ln3)}
.f-prompt-suggestions button { font-size:13px}
.f-prompt-suggestions button svg { color:var(--ice)}
.f-prompt-suggestions button:hover svg { transform:translate(2px,-2px)}
 @media(prefers-reduced-motion:reduce) { .f-prompt-suggestions,.f-prompt-suggestions * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Lightbulb />
        <b>Try asking</b>
      </section>
      {items.map((x, i) => (
        <button
          key={x}
          aria-pressed={v === x}
          onClick={() => {
            set(x);
            onSelect?.(x);
          }}
        >
          {[<BookOpen />, <ListTree />, <ListChecks />][i]}
          {x}
          <ArrowUpRight />
        </button>
      ))}
    </div>
  );
}
