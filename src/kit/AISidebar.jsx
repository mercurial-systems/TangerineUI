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
const PanelLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM6.5 6.5h2a1 1 0 0 1 1 1v9a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-9a1 1 0 0 1 1 -1ZM13 9h5M13 12h3" />
  </BridleIcon>
);
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);
const MessageSquare = (props) => (
  <BridleIcon {...props}>
    <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM6.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM10.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM14.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  </BridleIcon>
);

export default function AISidebar({
  threads = ["Launch checklist", "Brand direction", "Copy review"],
  onNew,
  onSelect,
} = {}) {
  const [v, set] = useState(threads),
    [active, pick] = useState(0);
  return (
    <div className="f-ai-sidebar">
      <style>{`
.f-ai-sidebar { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-ai-sidebar * { box-sizing:border-box}
 .f-ai-sidebar :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-ai-sidebar button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-ai-sidebar button:active { scale:.96}
 .f-ai-sidebar { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-ai-sidebar :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-ai-sidebar button:disabled { opacity:.48; cursor:default}
.f-ai-sidebar { --acc:#2fe6a7}
.f-ai-sidebar { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-ai-sidebar section,.f-ai-sidebar header,.f-ai-sidebar form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-ai-sidebar section b { margin-right:auto; font-weight:550}

.f-ai-sidebar small { color:#aaaab5; font-size:12px}

.f-ai-sidebar svg { width:17px; height:17px; color:var(--acc)}

.f-ai-sidebar button,.f-ai-sidebar a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-ai-sidebar button:hover,.f-ai-sidebar a:hover { background:#ffffff20}

.f-ai-sidebar button:disabled { opacity:.5}

.f-ai-sidebar button[aria-pressed=true],.f-ai-sidebar button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-ai-sidebar input,.f-ai-sidebar textarea,.f-ai-sidebar select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-ai-sidebar p,.f-ai-sidebar pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-ai-sidebar summary { cursor:pointer}

.f-ai-sidebar progress { width:100%; accent-color:#ff7941; height:9px}

.f-ai-sidebar article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-ai-sidebar input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-ai-sidebar { letter-spacing:-.015em}
.f-ai-sidebar section b { font-weight:560}
.f-ai-sidebar small { font-size:11.5px}
.f-ai-sidebar section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-ai-sidebar button { justify-content:flex-start; padding:9px 13px; gap:9px; background:none; border-color:transparent}
.f-ai-sidebar button[aria-pressed=true] { background:#ffffff0d; color:white}
.f-ai-sidebar button[aria-pressed=true] svg { color:#af97ff}
.f-ai-sidebar { gap:4px}
.f-ai-sidebar section { border-bottom:1px solid #ffffff14; padding-bottom:12px}
.f-ai-sidebar section button { background:#bca6ff20; border-radius:50%}
.f-ai-sidebar>div { max-height:145px; overflow:auto; display:grid; gap:4px; scrollbar-width:thin}
.f-ai-sidebar>div button { justify-content:flex-start; padding:11px 12px; color:#b5b5c1}
.f-ai-sidebar>div button[aria-pressed=true] { background:linear-gradient(105deg,#b597ff27,#b597ff09); box-shadow:inset 2px 0 #c2a6ff; color:white}
.f-ai-sidebar { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-ai-sidebar :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-ai-sidebar { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-ai-sidebar small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-ai-sidebar strong { letter-spacing:-.045em; font-weight:520}
.f-ai-sidebar b { font-weight:550}
.f-ai-sidebar input { accent-color:var(--acc)}
.f-ai-sidebar :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-ai-sidebar :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-ai-sidebar :is(input,textarea)::placeholder { color:#898f8c}
.f-ai-sidebar :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-ai-sidebar button { border-radius:8px; box-shadow:none}
.f-ai-sidebar button:hover { filter:brightness(1.16)}
.f-ai-sidebar input[type=checkbox] { accent-color:var(--acc)}
.f-ai-sidebar section svg { color:var(--acc)}
.f-ai-sidebar>section>small { font:10.5px var(--mono)}
.f-ai-sidebar>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-ai-sidebar>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-ai-sidebar>section:first-of-type>svg { color:var(--acc)}
.f-ai-sidebar>button { border:1px solid var(--ln); background:#101111; border-radius:8px}
.f-ai-sidebar>button[aria-pressed=true] { background:#0d1915; border-color:var(--acc); color:var(--acc)}
.f-ai-sidebar>button:hover { border-color:var(--ln3)}
.f-ai-sidebar>section button { color:var(--acc); border:1px solid var(--ln2)}
.f-ai-sidebar button[aria-pressed=true] { box-shadow:inset 2px 0 var(--acc)}
.f-ai-sidebar>div { max-height:166px}
.f-ai-sidebar>div button[aria-pressed=true] { background:#0e201a; color:var(--acc); box-shadow:inset 2px 0 var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-ai-sidebar,.f-ai-sidebar * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <PanelLeft />
        <b>Conversations</b>
        <button
          aria-label="New conversation"
          onClick={() => {
            set(["New thread", ...v]);
            pick(0);
            onNew?.();
          }}
        >
          <Plus />
        </button>
      </section>
      <div>
        {v.map((x, i) => (
          <button
            key={i}
            onClick={() => {
              pick(i);
              onSelect?.(x);
            }}
            aria-pressed={active === i}
          >
            <MessageSquare />
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
