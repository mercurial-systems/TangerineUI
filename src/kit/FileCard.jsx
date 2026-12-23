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
const FileText = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M8 11h4M8 14h8M8 17h6" />
  </BridleIcon>
);
const Download = (props) => (
  <BridleIcon {...props}>
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 3.5v11M7.5 10.5 12 15l4.5-4.5" />
  </BridleIcon>
);

export default function FileCard({
  name = "notes.txt",
  size = "5 bytes",
  url = "data:text/plain,Hello",
} = {}) {
  return (
    <div className="f-file-card">
      <style>{`
.f-file-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-file-card * { box-sizing:border-box}
 .f-file-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-file-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-file-card button:active { scale:.96}
 .f-file-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-file-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-file-card button:disabled { opacity:.48; cursor:default}
.f-file-card { --acc:#bdd4ff}
.f-file-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-file-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-file-card strong { letter-spacing:-.045em; font-weight:520}
.f-file-card b { font-weight:550}
.f-file-card input { accent-color:var(--acc)}
.f-file-card { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-file-card section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-file-card a { color:var(--tx); text-decoration:none}
.f-file-card a:hover { color:var(--acc)}
.f-file-card strong { font-size:24px}
.f-file-card img { object-fit:cover; width:100%; border-radius:7px}
.f-file-card section { justify-content:flex-start}
.f-file-card section>svg { background:#19212d; color:var(--acc); padding:9px; width:38px; height:38px; border-radius:9px}
.f-file-card a { margin-left:auto; padding:7px; border:1px solid var(--ln2); border-radius:7px; display:flex}
.f-file-card a svg { width:17px; height:17px}
 @media(prefers-reduced-motion:reduce) { .f-file-card,.f-file-card * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <FileText />
        <div>
          {name}
          <br />
          <small>{size}</small>
        </div>
        <a aria-label="Download" download={name} href={url}>
          <Download />
        </a>
      </section>
    </div>
  );
}
