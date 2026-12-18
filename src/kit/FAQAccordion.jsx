"use client";
import React from "react";

export default function FAQAccordion({
  items = [
    ["Is it free?", "Yes, under the MIT license."],
    ["What do I need?", "React and a JSX build tool."],
    ["Can I customize it?", "Edit the source directly."],
  ],
} = {}) {
  return (
    <div className="f-faq-accordion">
      <style>{`
.f-faq-accordion { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-faq-accordion * { box-sizing:border-box}
 .f-faq-accordion :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-faq-accordion button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-faq-accordion button:active { scale:.96}
 .f-faq-accordion { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-faq-accordion :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-faq-accordion button:disabled { opacity:.48; cursor:default}
.f-faq-accordion { --acc:#bdd4ff}
.f-faq-accordion { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-faq-accordion { flex-direction:column; align-items:stretch}
.f-faq-accordion strong { font-size:23px; letter-spacing:-.04em}
.f-faq-accordion small { color:#b0b1bc}
.f-faq-accordion section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-faq-accordion p { margin:0}
.f-faq-accordion a { color:#8ab3ff}
.f-faq-accordion img { width:100%; object-fit:cover; border-radius:10px}
.f-faq-accordion summary { cursor:pointer; padding:7px}
.f-faq-accordion { letter-spacing:-.018em; font-size:13px}
.f-faq-accordion input,.f-faq-accordion select,.f-faq-accordion textarea { outline-offset:2px; accent-color:var(--acc)}
.f-faq-accordion :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-faq-accordion button:disabled { opacity:.55; cursor:default}
.f-faq-accordion { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-faq-accordion strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-faq-accordion button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-faq-accordion button:hover { filter:brightness(1.15); translate:0 -1px}
.f-faq-accordion :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-faq-accordion input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-faq-accordion input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-faq-accordion input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-faq-accordion small { color:#b0b0bc}
.f-faq-accordion { gap:0; background:#161619}
.f-faq-accordion details+details { border-top:1px solid #ffffff12}
.f-faq-accordion summary { padding:15px 0; font-size:14px; list-style:none; display:flex; justify-content:space-between}
.f-faq-accordion summary:after { content:"+"; color:#aba7b1}
.f-faq-accordion details[open] summary:after { content:"−"}
.f-faq-accordion small { display:block; padding:0 0 14px}
.f-faq-accordion>b { font-size:18px; letter-spacing:-.04em; margin-bottom:10px; font-weight:570}
.f-faq-accordion summary:hover,.f-faq-accordion details[open] summary { color:#c2b1ff}
.f-faq-accordion details[open] summary:after { rotate:180deg}
.f-faq-accordion { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-faq-accordion :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-faq-accordion { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-faq-accordion small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-faq-accordion strong { letter-spacing:-.045em; font-weight:520}
.f-faq-accordion b { font-weight:550}
.f-faq-accordion input { accent-color:var(--acc)}
.f-faq-accordion :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-faq-accordion :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-faq-accordion :is(input,textarea)::placeholder { color:#898f8c}
.f-faq-accordion :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-faq-accordion button { border-radius:8px; box-shadow:none}
.f-faq-accordion button:hover { filter:brightness(1.16)}
.f-faq-accordion input[type=checkbox] { accent-color:var(--acc)}
.f-faq-accordion section svg { color:var(--acc)}
.f-faq-accordion>section>small { font:10.5px var(--mono)}
.f-faq-accordion>b { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-faq-accordion summary { font-size:14px; font-weight:490}
.f-faq-accordion details[open] summary { color:var(--acc)}
.f-faq-accordion details[open] small { font:13px/1.6 system-ui}
.f-faq-accordion summary:after { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-faq-accordion,.f-faq-accordion * { animation:none!important; transition:none!important}
}

`}</style>
      <b>Common questions</b>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <small>{a}</small>
        </details>
      ))}
    </div>
  );
}
