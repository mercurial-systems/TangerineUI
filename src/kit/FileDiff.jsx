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
const FileCode = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M10 12l-2.5 2.5L10 17M14 12l2.5 2.5L14 17M12.8 11.5l-1.6 6" />
  </BridleIcon>
);
const Undo2 = (props) => (
  <BridleIcon {...props}>
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11M9 4 4 9l5 5" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);

export default function FileDiff({
  file = "theme.css",
  before = "gap: 8px",
  after = "gap: 16px",
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-file-diff">
      <style>{`
.f-file-diff { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-file-diff * { box-sizing:border-box}
 .f-file-diff :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-file-diff button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-file-diff button:active { scale:.96}
 .f-file-diff { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-file-diff :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-file-diff button:disabled { opacity:.48; cursor:default}
.f-file-diff { --acc:#2fe6a7}
.f-file-diff { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-file-diff section,.f-file-diff header,.f-file-diff form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-file-diff section b { margin-right:auto; font-weight:550}

.f-file-diff small { color:#aaaab5; font-size:12px}

.f-file-diff svg { width:17px; height:17px; color:var(--acc)}

.f-file-diff button,.f-file-diff a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-file-diff button:hover,.f-file-diff a:hover { background:#ffffff20}

.f-file-diff button:disabled { opacity:.5}

.f-file-diff button[aria-pressed=true],.f-file-diff button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-file-diff input,.f-file-diff textarea,.f-file-diff select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-file-diff p,.f-file-diff pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-file-diff summary { cursor:pointer}

.f-file-diff progress { width:100%; accent-color:#ff7941; height:9px}

.f-file-diff article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-file-diff input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-file-diff { letter-spacing:-.015em}
.f-file-diff section b { font-weight:560}
.f-file-diff small { font-size:11.5px}
.f-file-diff section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-file-diff article { padding:0}
.f-file-diff article p { padding:8px 12px; font-family:monospace; background:#ff697714}
.f-file-diff article p+p { background:#53e1a613}
.f-file-diff article { border:1px solid #ffffff0f}
.f-file-diff article p { font:12px/1.6 monospace; padding:10px 13px}
.f-file-diff button { align-self:end; padding:8px 13px; color:#a0edc5; background:#85e7ab15; border-color:#78faad1c}
.f-file-diff button svg { color:inherit}
.f-file-diff { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-file-diff :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-file-diff { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-file-diff small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-file-diff strong { letter-spacing:-.045em; font-weight:520}
.f-file-diff b { font-weight:550}
.f-file-diff input { accent-color:var(--acc)}
.f-file-diff :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-file-diff :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-file-diff :is(input,textarea)::placeholder { color:#898f8c}
.f-file-diff :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-file-diff button { border-radius:8px; box-shadow:none}
.f-file-diff button:hover { filter:brightness(1.16)}
.f-file-diff input[type=checkbox] { accent-color:var(--acc)}
.f-file-diff section svg { color:var(--acc)}
.f-file-diff>section>small { font:10.5px var(--mono)}
.f-file-diff>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-file-diff>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-file-diff>section:first-of-type>svg { color:var(--acc)}
.f-file-diff pre,.f-file-diff article { background:#0c0e0e; font:12px/1.65 var(--mono); border-radius:8px}
.f-file-diff pre { color:#c3d3cc}
.f-file-diff section button { border:1px solid var(--ln2); background:transparent}
.f-file-diff article p { border-radius:0; padding:10px; border-left:2px solid currentColor}
.f-file-diff>button { border:1px solid var(--ln2); color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-file-diff,.f-file-diff * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <FileCode />
        <b>{file}</b>
      </section>
      <article>
        <p style={{ color: "#ff8383" }}>− {before}</p>
        <p style={{ color: "#6ee8b7" }}>+ {after}</p>
      </article>
      <button
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
      >
        {v ? <Undo2 /> : <Check />}
        {v ? "Undo" : "Accept change"}
      </button>
    </div>
  );
}
