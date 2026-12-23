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
const CalendarDays = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 9.5h18M8 3v3M16 3v3" />
    <path d="M7.5 13.5h.01" strokeWidth="1.8" />
    <path d="M10.5 13.5h.01" strokeWidth="1.8" />
    <path d="M7.5 17h.01" strokeWidth="1.8" />
    <path d="M10.5 17h.01" strokeWidth="1.8" />
    <path d="M14.5 12.5h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1Z" />
  </BridleIcon>
);

export default function CalendarTile({
  month = "October",
  day = 24,
  event = "Team workshop",
} = {}) {
  return (
    <div className="f-calendar-tile">
      <style>{`
.f-calendar-tile { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-calendar-tile * { box-sizing:border-box}
 .f-calendar-tile :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-calendar-tile button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-calendar-tile button:active { scale:.96}
 .f-calendar-tile { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-calendar-tile :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-calendar-tile button:disabled { opacity:.48; cursor:default}
.f-calendar-tile { --acc:#ff793e}
.f-calendar-tile { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-calendar-tile small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-calendar-tile strong { letter-spacing:-.045em; font-weight:520}
.f-calendar-tile b { font-weight:550}
.f-calendar-tile input { accent-color:var(--acc)}
.f-calendar-tile { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-calendar-tile section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-calendar-tile a { color:var(--tx); text-decoration:none}
.f-calendar-tile a:hover { color:var(--acc)}
.f-calendar-tile strong { font-size:24px}
.f-calendar-tile img { object-fit:cover; width:100%; border-radius:7px}
.f-calendar-tile { width:202px; gap:12px}
.f-calendar-tile section { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4); border-bottom:1px solid var(--ln2); padding-bottom:10px}
.f-calendar-tile svg { color:var(--heat)}
.f-calendar-tile strong { font-size:68px; line-height:1; font-weight:440}
 @media(prefers-reduced-motion:reduce) { .f-calendar-tile,.f-calendar-tile * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <CalendarDays />
        {month}
      </section>
      <strong>{day}</strong>
      {event}
    </div>
  );
}
