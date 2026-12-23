"use client";
import React, { useState, useEffect } from "react";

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
function BrainCircuit(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M17.1 10.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0ZM17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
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
          d="M17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M12 4.5a3 3 0 0 0-5.5 1.2A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 1 5.5 3.5 3.5 0 0 0 4 4 3 3 0 0 0 3-1Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M12 7.5h3l2 2M12 12h5M12 16.5h3l2-2" />
      </g>
      <g mask={`url(#${id}2)`}>
        <path d="M17.1 10.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" />
      </g>
      <path d="M17.1 13.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z" />
    </BridleIcon>
  );
}
const Search = (props) => (
  <BridleIcon {...props}>
    <path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0ZM15.4 15.4 20.5 20.5" />
  </BridleIcon>
);
const PenLine = (props) => (
  <BridleIcon {...props}>
    <path d="M15 4.5l4.5 4.5L9 19.5l-5.5 1 1-5.5ZM4.5 15l4.5 4.5-5.5 1ZM13 6.5l4.5 4.5" />
  </BridleIcon>
);

export default function AgentLoadingStates({
  labels = ["Thinking", "Searching", "Composing"],
} = {}) {
  const [v, set] = useState(0);
  useEffect(() => {
    let t = setInterval(() => set((x) => (x + 1) % labels.length), 2100);
    return () => clearInterval(t);
  }, [labels.length]);
  return (
    <div className="f-agent-loading-states">
      <style>{`
.f-agent-loading-states { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-loading-states * { box-sizing:border-box}
 .f-agent-loading-states :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-loading-states button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-loading-states button:active { scale:.96}
 .f-agent-loading-states { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-agent-loading-states :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-agent-loading-states button:disabled { opacity:.48; cursor:default}
.f-agent-loading-states { --acc:#91dafa}
.f-agent-loading-states { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-agent-loading-states section,.f-agent-loading-states header,.f-agent-loading-states form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-agent-loading-states section b { margin-right:auto; font-weight:550}

.f-agent-loading-states small { color:#aaaab5; font-size:12px}

.f-agent-loading-states svg { width:17px; height:17px; color:var(--acc)}

.f-agent-loading-states button,.f-agent-loading-states a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-agent-loading-states button:hover,.f-agent-loading-states a:hover { background:#ffffff20}

.f-agent-loading-states button:disabled { opacity:.5}

.f-agent-loading-states button[aria-pressed=true],.f-agent-loading-states button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-agent-loading-states input,.f-agent-loading-states textarea,.f-agent-loading-states select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-agent-loading-states p,.f-agent-loading-states pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-agent-loading-states summary { cursor:pointer}

.f-agent-loading-states progress { width:100%; accent-color:#ff7941; height:9px}

.f-agent-loading-states article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-agent-loading-states input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-agent-loading-states i { background:#ff8647; width:6px; height:6px; border-radius:50%; animation:agent-loading-states-motion 1s infinite}
@keyframes agent-loading-states-motion { 50% { opacity:.3; translate:0 -4px}
}
.f-agent-loading-states { letter-spacing:-.015em}
.f-agent-loading-states section b { font-weight:560}
.f-agent-loading-states small { font-size:11.5px}
.f-agent-loading-states section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-agent-loading-states { width:auto; padding:14px 20px; border-radius:40px}
.f-agent-loading-states b { background:linear-gradient(90deg,#b49bff,white,#b49bff); background-clip:text; color:transparent}
.f-agent-loading-states section { min-width:186px; background:linear-gradient(107deg,#302534,#17161c); border-color:#dba2ff38; box-shadow:inset 0 1px #ffffff0d,0 8px 30px #0004}
.f-agent-loading-states section b { animation:agent-loading-states-motion-in .45s}
.f-agent-loading-states section i { background:#e1a5fe}
@keyframes agent-loading-states-motion-in { from { filter:blur(4px); opacity:0; translate:0 4px}
}
.f-agent-loading-states { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-agent-loading-states :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-agent-loading-states { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-agent-loading-states small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-agent-loading-states strong { letter-spacing:-.045em; font-weight:520}
.f-agent-loading-states b { font-weight:550}
.f-agent-loading-states input { accent-color:var(--acc)}
.f-agent-loading-states :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-agent-loading-states :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-agent-loading-states :is(input,textarea)::placeholder { color:#898f8c}
.f-agent-loading-states :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-agent-loading-states button { border-radius:8px; box-shadow:none}
.f-agent-loading-states button:hover { filter:brightness(1.16)}
.f-agent-loading-states input[type=checkbox] { accent-color:var(--acc)}
.f-agent-loading-states section svg { color:var(--acc)}
.f-agent-loading-states>section>small { font:10.5px var(--mono)}
.f-agent-loading-states { background:none; border:none; box-shadow:none}
.f-agent-loading-states>section { padding:12px 14px; min-width:225px; border:1px solid var(--ln2); background:#070808; box-shadow:none; border-radius:9px; font:12px var(--mono); color:var(--ice)}
.f-agent-loading-states section i { background:var(--ice); box-shadow:none; border-radius:1px}
 @media(prefers-reduced-motion:reduce) { .f-agent-loading-states,.f-agent-loading-states * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        {[<BrainCircuit />, <Search />, <PenLine />][v % 3]}
        <b key={v}>{labels[v]}</b>
        {[1, 2, 3].map((i) => (
          <i key={i} style={{ animationDelay: i * 0.19 + "s" }} />
        ))}
      </section>
    </div>
  );
}
