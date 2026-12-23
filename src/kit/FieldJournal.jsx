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
function Mountain(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}2`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M9.8 2.8h4l-1 1.3 1 1.3h-4Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M2.5 20.5 9.5 7l3.5 6 2.5-3.5 6 10.5ZM7.4 11l1.3.8 1.2-1 1.3 1 .8-.6" />
      <g mask={`url(#${id}2)`}>
        <path d="M9.5 7V2.8" />
      </g>
      <path d="M9.8 2.8h4l-1 1.3 1 1.3h-4Z" />
    </BridleIcon>
  );
}
const ArrowLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </BridleIcon>
);
const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);

export default function FieldJournal({
  brand = "FIELDNOTES",
  stories = [
    {
      title: "Alpine light",
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=540&q=85",
      place: "Dolomites, Italy",
      date: "18 May",
    },
    {
      title: "The last mile",
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=540&q=85",
      place: "Utah, USA",
      date: "24 June",
    },
    {
      title: "Open water",
      src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=540&q=85",
      place: "Pacific ocean",
      date: "02 July",
    },
  ],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-field-journal">
      <style>{`
.f-field-journal { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-field-journal * { box-sizing:border-box}
 .f-field-journal :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-field-journal button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-field-journal button:active { scale:.96}
 .f-field-journal { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-field-journal :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-field-journal button:disabled { opacity:.48; cursor:default}
.f-field-journal { --acc:#ff995b}
.f-field-journal { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-field-journal section { display:flex; align-items:center; gap:10px}
.f-field-journal section b { margin-right:auto; font-weight:560}
.f-field-journal small { font-size:12px; color:#a09fa6}
.f-field-journal strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-field-journal button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-field-journal button:hover { background:#ffffff17; color:white}
.f-field-journal svg { width:16px; height:16px}
.f-field-journal button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-field-journal em { font:inherit; color:inherit}
.f-field-journal { overflow:hidden; isolation:isolate; height:302px; justify-content:space-between; padding:25px; font-size:11px; letter-spacing:.12em}
.f-field-journal img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:-2; animation:field-journal-motion .7s ease}
.f-field-journal:before { content:""; position:absolute; inset:0; background:linear-gradient(#0007,transparent 35%,#000a); z-index:-1}
.f-field-journal small { color:#fbfaf0; font-size:10px; text-transform:uppercase; letter-spacing:.2em}
.f-field-journal strong { display:block; font:italic clamp(36px,4vw,58px)/1.07 Georgia; letter-spacing:-.055em; padding-top:6px}
.f-field-journal div { margin-top:auto}
.f-field-journal button { border-radius:50%; padding:10px; backdrop-filter:blur(12px); color:white; border:1px solid #fff6}
@keyframes field-journal-motion { from { opacity:.25; scale:1.08}
}
.f-field-journal { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-field-journal :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-field-journal { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-field-journal small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-field-journal strong { letter-spacing:-.045em; font-weight:520}
.f-field-journal b { font-weight:550}
.f-field-journal input { accent-color:var(--acc)}
.f-field-journal :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-field-journal :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-field-journal :is(input,textarea)::placeholder { color:#898f8c}
.f-field-journal :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-field-journal button { border-radius:8px; box-shadow:none}
.f-field-journal button:hover { filter:brightness(1.16)}
.f-field-journal input[type=checkbox] { accent-color:var(--acc)}
.f-field-journal section svg { color:var(--acc)}
.f-field-journal>section>small { font:10.5px var(--mono)}
.f-field-journal { padding:20px; background:#090909}
.f-field-journal>img { opacity:.72; z-index:-1}
.f-field-journal>div strong { font:italic 37px Georgia; letter-spacing:-.06em}
.f-field-journal section button { border:1px solid #ffffff50; background:#04040488; border-radius:8px}
.f-field-journal small { color:white}
.f-field-journal { overflow:hidden}
 @media(prefers-reduced-motion:reduce) { .f-field-journal,.f-field-journal * { animation:none!important; transition:none!important}
}

`}</style>
      <img key={v} src={stories[v].src} alt="" />
      <section>
        <Mountain />
        <b>{brand}</b>VOL. 0{v + 1}
      </section>
      <div>
        <small>{stories[v].place}</small>
        <strong>{stories[v].title}</strong>
      </div>
      <section>
        <b>{stories[v].date}</b>
        <button
          aria-label="Previous story"
          onClick={() => set((v + stories.length - 1) % stories.length)}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label="Next story"
          onClick={() => set((v + 1) % stories.length)}
        >
          <ArrowRight />
        </button>
      </section>
    </div>
  );
}
