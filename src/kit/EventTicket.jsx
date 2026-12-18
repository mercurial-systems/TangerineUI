"use client";
import React from "react";
import { Ticket } from "lucide-react";

export default function EventTicket({
  date = "OCT 24 · 19:00",
  title = "Jazz Nights",
  venue = "Studio 8",
} = {}) {
  return (
    <div className="f-event-ticket">
      <style>{`
.f-event-ticket { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-event-ticket * { box-sizing:border-box}
 .f-event-ticket :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-event-ticket button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-event-ticket button:active { scale:.96}
 .f-event-ticket { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-event-ticket :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-event-ticket button:disabled { opacity:.48; cursor:default}
.f-event-ticket { --acc:#e6c77b}
.f-event-ticket { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-event-ticket small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-event-ticket strong { letter-spacing:-.045em; font-weight:520}
.f-event-ticket b { font-weight:550}
.f-event-ticket input { accent-color:var(--acc)}
.f-event-ticket { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-event-ticket section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-event-ticket a { color:var(--tx); text-decoration:none}
.f-event-ticket a:hover { color:var(--acc)}
.f-event-ticket strong { font-size:24px}
.f-event-ticket img { object-fit:cover; width:100%; border-radius:7px}
.f-event-ticket { background:linear-gradient(115deg,#1d180f,#080807); border-color:#806838}
.f-event-ticket strong { font:italic 37px Georgia; color:var(--acc)}
.f-event-ticket section { border-top:1px dashed #d8b95c55; padding-top:12px}
.f-event-ticket>div { background:repeating-linear-gradient(90deg,#e0c573 0 1px,transparent 1px 4px,#e0c573 4px 6px,transparent 6px 7px); height:22px}
 @media(prefers-reduced-motion:reduce) { .f-event-ticket,.f-event-ticket * { animation:none!important; transition:none!important}
}

`}</style>
      <small>{date}</small>
      <strong>{title}</strong>
      <section>
        {venue}
        <Ticket />
      </section>
      <div />
    </div>
  );
}
