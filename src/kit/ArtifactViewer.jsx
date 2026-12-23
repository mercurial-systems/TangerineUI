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
const FileText = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M8 11h4M8 14h8M8 17h6" />
  </BridleIcon>
);

export default function ArtifactViewer({
  title = "Brief",
  text = "Launch checklist",
} = {}) {
  const [v, set] = useState(text);
  return (
    <div className="f-artifact-viewer">
      <style>{`
.f-artifact-viewer { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-artifact-viewer * { box-sizing:border-box}
 .f-artifact-viewer :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-artifact-viewer button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-artifact-viewer button:active { scale:.96}
 .f-artifact-viewer { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-artifact-viewer :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-artifact-viewer button:disabled { opacity:.48; cursor:default}
.f-artifact-viewer { --acc:#e6c77b}
.f-artifact-viewer { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-artifact-viewer section,.f-artifact-viewer header,.f-artifact-viewer form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-artifact-viewer section b { margin-right:auto; font-weight:550}

.f-artifact-viewer small { color:#aaaab5; font-size:12px}

.f-artifact-viewer svg { width:17px; height:17px; color:var(--acc)}

.f-artifact-viewer button,.f-artifact-viewer a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-artifact-viewer button:hover,.f-artifact-viewer a:hover { background:#ffffff20}

.f-artifact-viewer button:disabled { opacity:.5}

.f-artifact-viewer button[aria-pressed=true],.f-artifact-viewer button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-artifact-viewer input,.f-artifact-viewer textarea,.f-artifact-viewer select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-artifact-viewer p,.f-artifact-viewer pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-artifact-viewer summary { cursor:pointer}

.f-artifact-viewer progress { width:100%; accent-color:#ff7941; height:9px}

.f-artifact-viewer article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-artifact-viewer input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-artifact-viewer { letter-spacing:-.015em}
.f-artifact-viewer section b { font-weight:560}
.f-artifact-viewer small { font-size:11.5px}
.f-artifact-viewer section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-artifact-viewer { background:#0d0e0f; gap:14px; padding:14px}
.f-artifact-viewer textarea { background:#f3efe6; color:#2b2822; font:italic 20px/1.45 Georgia; padding:18px; box-shadow:inset 0 -12px 18px #0001}
.f-artifact-viewer a { border-radius:13px}
.f-artifact-viewer { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-artifact-viewer :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-artifact-viewer { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-artifact-viewer small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-artifact-viewer strong { letter-spacing:-.045em; font-weight:520}
.f-artifact-viewer b { font-weight:550}
.f-artifact-viewer input { accent-color:var(--acc)}
.f-artifact-viewer :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-artifact-viewer :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-artifact-viewer :is(input,textarea)::placeholder { color:#898f8c}
.f-artifact-viewer :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-artifact-viewer button { border-radius:8px; box-shadow:none}
.f-artifact-viewer button:hover { filter:brightness(1.16)}
.f-artifact-viewer input[type=checkbox] { accent-color:var(--acc)}
.f-artifact-viewer section svg { color:var(--acc)}
.f-artifact-viewer>section>small { font:10.5px var(--mono)}
.f-artifact-viewer>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-artifact-viewer>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-artifact-viewer>section:first-of-type>svg { color:var(--acc)}
.f-artifact-viewer textarea { background:#12110e; color:#ede5cb; font:20px/1.5 Georgia; border-color:#d8b95c44}
.f-artifact-viewer a { color:var(--acc); font:12px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-artifact-viewer,.f-artifact-viewer * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <FileText />
        <b>{title}</b>
        <a
          download="artifact.txt"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(v)}
        >
          Export
        </a>
      </section>
      <textarea value={v} onChange={(e) => set(e.target.value)} rows={4} />
    </div>
  );
}
