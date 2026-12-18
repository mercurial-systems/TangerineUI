"use client";
import React from "react";
import { House, ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  items = [
    { label: "Tangerine", href: "#" },
    { label: "Library", href: "#components" },
    { label: "Guide", href: "#docs" },
  ],
} = {}) {
  return (
    <div className="f-breadcrumbs">
      <style>{`
.f-breadcrumbs { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-breadcrumbs * { box-sizing:border-box}
 .f-breadcrumbs :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-breadcrumbs button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-breadcrumbs button:active { scale:.96}
 .f-breadcrumbs { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-breadcrumbs :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-breadcrumbs button:disabled { opacity:.48; cursor:default}
.f-breadcrumbs { --acc:#bdd4ff}
.f-breadcrumbs a { color:inherit; text-decoration:none}
.f-breadcrumbs a:hover { text-decoration:underline}
.f-breadcrumbs { color:var(--tangerine-ink,inherit)}
.f-breadcrumbs { font-size:13px; gap:8px; color:#a9a9b1}
.f-breadcrumbs a:last-child { padding:6px 10px; border-radius:8px; background:#ffffff0d; color:#eee}
.f-breadcrumbs svg { color:#777780}
.f-breadcrumbs { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-breadcrumbs :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-breadcrumbs { font:12px var(--mono); color:var(--t4)}
.f-breadcrumbs svg { color:var(--ice)}
.f-breadcrumbs a:last-child { color:var(--acc); border:1px solid var(--ln2); border-radius:6px; background:#111}
 @media(prefers-reduced-motion:reduce) { .f-breadcrumbs,.f-breadcrumbs * { animation:none!important; transition:none!important}
}

`}</style>
      <House size={15} />
      {items.map(({ label, href }, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={14} />}
          <a href={href}>{label}</a>
        </React.Fragment>
      ))}
    </div>
  );
}
