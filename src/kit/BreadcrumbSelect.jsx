"use client";
import React from "react";
import { Folder, ChevronsUpDown } from "lucide-react";

export default function BreadcrumbSelect({
  items = [
    ["Home", "#"],
    ["Components", "#components"],
    ["Documentation", "#docs"],
  ],
} = {}) {
  return (
    <div className="f-breadcrumb-select">
      <style>{`
.f-breadcrumb-select { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-breadcrumb-select * { box-sizing:border-box}
 .f-breadcrumb-select :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-breadcrumb-select button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-breadcrumb-select button:active { scale:.96}
 .f-breadcrumb-select { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-breadcrumb-select :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-breadcrumb-select button:disabled { opacity:.48; cursor:default}
.f-breadcrumb-select { --acc:#bdd4ff}
.f-breadcrumb-select { width:min(260px,90%); border-radius:13px; color:#eee; background:linear-gradient(#2a2a2f,#0d0e0f); border:1px solid #ffffff20; box-shadow:0 4px 15px #0003}
.f-breadcrumb-select select { color-scheme:dark; appearance:none; width:100%; padding:15px 42px; background:none; border:none; cursor:pointer}
.f-breadcrumb-select svg { position:absolute; left:14px; pointer-events:none; color:#bfabff}
.f-breadcrumb-select svg:last-child { right:14px; left:auto; color:#aaa}
.f-breadcrumb-select { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-breadcrumb-select :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-breadcrumb-select { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-breadcrumb-select small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-breadcrumb-select strong { letter-spacing:-.045em; font-weight:520}
.f-breadcrumb-select b { font-weight:550}
.f-breadcrumb-select input { accent-color:var(--acc)}
.f-breadcrumb-select { padding:11px 14px; font:13px var(--mono)}
.f-breadcrumb-select svg { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-breadcrumb-select,.f-breadcrumb-select * { animation:none!important; transition:none!important}
}

`}</style>
      <Folder size={17} />
      <select
        aria-label="Navigate"
        onChange={(e) => (location.hash = e.target.value)}
      >
        {items.map(([name, path]) => (
          <option value={path} key={path}>
            {name}
          </option>
        ))}
      </select>
      <ChevronsUpDown size={15} />
    </div>
  );
}
