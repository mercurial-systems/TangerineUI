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
const BookOpen = (props) => (
  <BridleIcon {...props}>
    <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2ZM4 20a2 2 0 0 0 2 2h13v-4M14 3v6l2-1.5 2 1.5V3Z" />
  </BridleIcon>
);
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
  </BridleIcon>
);

export default function Citations({
  sources = [
    ["React reference", "https://react.dev/reference/react"],
    ["Web APIs", "https://developer.mozilla.org/en-US/docs/Web/API"],
  ],
} = {}) {
  return (
    <div className="f-citations">
      <style>{`
.f-citations { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-citations * { box-sizing:border-box}
 .f-citations :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-citations button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-citations button:active { scale:.96}
 .f-citations { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-citations :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-citations button:disabled { opacity:.48; cursor:default}
.f-citations { --acc:#bdd4ff}
.f-citations { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-citations section,.f-citations header,.f-citations form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-citations section b { margin-right:auto; font-weight:550}

.f-citations small { color:#aaaab5; font-size:12px}

.f-citations svg { width:17px; height:17px; color:var(--acc)}

.f-citations button,.f-citations a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-citations button:hover,.f-citations a:hover { background:#ffffff20}

.f-citations button:disabled { opacity:.5}

.f-citations button[aria-pressed=true],.f-citations button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-citations input,.f-citations textarea,.f-citations select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-citations p,.f-citations pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-citations summary { cursor:pointer}

.f-citations progress { width:100%; accent-color:#ff7941; height:9px}

.f-citations article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-citations input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-citations { letter-spacing:-.015em}
.f-citations section b { font-weight:560}
.f-citations small { font-size:11.5px}
.f-citations section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-citations a { justify-content:flex-start; gap:10px; border:0; border-radius:11px; background:#ffffff06; padding:10px}
.f-citations a span { display:grid; place-items:center; height:25px; width:25px; font:13px monospace; color:#92d6ff; background:#91bcff1c; border-radius:7px}
.f-citations a>svg { margin-left:auto; color:#aaa; width:15px}
.f-citations { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-citations :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-citations { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-citations small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-citations strong { letter-spacing:-.045em; font-weight:520}
.f-citations b { font-weight:550}
.f-citations input { accent-color:var(--acc)}
.f-citations :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-citations :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-citations :is(input,textarea)::placeholder { color:#898f8c}
.f-citations :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-citations button { border-radius:8px; box-shadow:none}
.f-citations button:hover { filter:brightness(1.16)}
.f-citations input[type=checkbox] { accent-color:var(--acc)}
.f-citations section svg { color:var(--acc)}
.f-citations>section>small { font:10.5px var(--mono)}
.f-citations>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-citations>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-citations>section:first-of-type>svg { color:var(--acc)}
.f-citations a { border-bottom:1px solid var(--ln); background:none; border-radius:0}
.f-citations a span { font:12px var(--mono); color:var(--ice); border-radius:5px}
.f-citations a:hover { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-citations,.f-citations * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <BookOpen />
        <b>Sources</b>
        <small>{sources.length}</small>
      </section>
      {sources.map(([title, url], i) => (
        <a key={url} href={url} target="_blank" rel="noreferrer">
          <span>{i + 1}</span>
          {title}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
