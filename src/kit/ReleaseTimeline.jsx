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
const Rocket = (props) => (
  <BridleIcon {...props}>
    <path d="M7 12.5 4 15.5V19l3-2.5ZM17 12.5l3 3V19l-3-2.5ZM10 17c0 2 1 3.5 2 4.5 1-1 2-2.5 2-4.5ZM12 2.5c3.5 2.2 5 5.8 5 9.5v4.5H7V12c0-3.7 1.5-7.3 5-9.5ZM10 9.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z" />
  </BridleIcon>
);
const Minus = (props) => (
  <BridleIcon {...props}>
    <path d="M5 12h14" />
  </BridleIcon>
);
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);

export default function ReleaseTimeline({
  releases = [
    [
      "v2.3",
      "AI code editor",
      "Review inline changes and apply generated patches.",
    ],
    ["v2.2", "Shared workspace", "Invite collaborators and assign roles."],
    ["v2.1", "Command menu", "Search the workspace with your keyboard."],
  ],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-release-timeline">
      <style>{`
.f-release-timeline { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-release-timeline * { box-sizing:border-box}
 .f-release-timeline :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-release-timeline button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-release-timeline button:active { scale:.96}
 .f-release-timeline { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-release-timeline :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-release-timeline button:disabled { opacity:.48; cursor:default}
.f-release-timeline { --acc:#ff793e}
.f-release-timeline { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-release-timeline section { display:flex; align-items:center; gap:10px}
.f-release-timeline section b { margin-right:auto; font-weight:560}
.f-release-timeline small { font-size:12px; color:#a09fa6}
.f-release-timeline strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-release-timeline button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-release-timeline button:hover { background:#ffffff17; color:white}
.f-release-timeline svg { width:16px; height:16px}
.f-release-timeline button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-release-timeline em { font:inherit; color:inherit}
.f-release-timeline div { border-left:1px solid #414146; margin-left:6px}
.f-release-timeline button { width:100%; border:none; background:none; justify-content:start; gap:16px; padding:10px 0; font-size:13px; color:#aaa}
.f-release-timeline button b { flex:1; text-align:left; color:white; font-size:14px}
.f-release-timeline i { height:11px; width:11px; border-radius:50%; background:#54545c; margin-left:-6px}
.f-release-timeline button[aria-expanded=true] i { background:#ff8652; box-shadow:0 0 0 5px #ff865227}
.f-release-timeline p { margin:0; padding:7px 16px 13px; color:#aaa; font-size:13px}
.f-release-timeline { gap:0}
.f-release-timeline section { margin-bottom:16px}
.f-release-timeline { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-release-timeline :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-release-timeline { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-release-timeline small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-release-timeline strong { letter-spacing:-.045em; font-weight:520}
.f-release-timeline b { font-weight:550}
.f-release-timeline input { accent-color:var(--acc)}
.f-release-timeline :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-release-timeline :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-release-timeline :is(input,textarea)::placeholder { color:#898f8c}
.f-release-timeline :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-release-timeline button { border-radius:8px; box-shadow:none}
.f-release-timeline button:hover { filter:brightness(1.16)}
.f-release-timeline input[type=checkbox] { accent-color:var(--acc)}
.f-release-timeline section svg { color:var(--acc)}
.f-release-timeline>section>small { font:10.5px var(--mono)}
.f-release-timeline>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-release-timeline>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-release-timeline>section:first-of-type>svg { color:var(--acc)}
.f-release-timeline button i { border-radius:1px; rotate:45deg; box-shadow:none}
.f-release-timeline button[aria-expanded=true] { color:var(--heat)}
.f-release-timeline button b { color:white}
.f-release-timeline div p { border-left:1px solid var(--heat); padding-left:13px; color:var(--t4)}
 @media(prefers-reduced-motion:reduce) { .f-release-timeline,.f-release-timeline * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Rocket />
        <b>Changelog</b>
        <small>{releases.length} updates</small>
      </section>
      {releases.map(([version, title, summary], i) => (
        <div key={version}>
          <button onClick={() => set(v === i ? -1 : i)} aria-expanded={v === i}>
            <i />
            {version}
            <b>{title}</b>
            {v === i ? <Minus /> : <Plus />}
          </button>
          {v === i && <p>{summary}</p>}
        </div>
      ))}
    </div>
  );
}
