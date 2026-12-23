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
const Workflow = (props) => (
  <BridleIcon {...props}>
    <path d="M4.5 3h4a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-3a1.5 1.5 0 0 1 1.5 -1.5ZM15.5 15h4a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-3a1.5 1.5 0 0 1 1.5 -1.5ZM14.5 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM10 6h4.5M6.5 9v6.5a2 2 0 0 0 2 2H14" />
  </BridleIcon>
);
const Database = (props) => (
  <BridleIcon {...props}>
    <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3v12c0 1.7-3.1 3-7 3s-7-1.3-7-3ZM5 6a7 3 0 1 0 14 0a7 3 0 1 0 -14 0ZM5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    <path d="M8 17.5h.01" strokeWidth="1.8" />
  </BridleIcon>
);
const Search = (props) => (
  <BridleIcon {...props}>
    <path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0ZM15.4 15.4 20.5 20.5" />
  </BridleIcon>
);
const FileText = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M8 11h4M8 14h8M8 17h6" />
  </BridleIcon>
);
function Sparkles(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 5.5Q12.1 10.9 17.5 13Q12.1 15.1 10 20.5Q7.9 15.1 2.5 13Q7.9 10.9 10 5.5Z" />
      </g>
      <path d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z" />
    </BridleIcon>
  );
}
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Meter({ v, className, color }) {
  return (
    <div className={cn("meter", className)}>
      <i
        style={{
          width: `${Math.max(0, Math.min(1, v)) * 100}%`,
          background: color,
        }}
      />
    </div>
  );
}

export default function AgentPipeline({
  title = "Research workflow",
  labels = ["Input", "Search", "Extract", "Report"],
  onStep,
} = {}) {
  const [v, set] = useState(0);
  useEffect(() => {
    if (v > 0 && v < 4) {
      const id = setTimeout(() => {
        set(v + 1);
        onStep?.(v);
      }, 950);
      return () => clearTimeout(id);
    }
  }, [v]);
  return (
    <div className="f-agent-pipeline">
      <style>{`
.f-agent-pipeline { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-pipeline * { box-sizing:border-box}
 .f-agent-pipeline :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-pipeline button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-pipeline button:active { scale:.96}
 .f-agent-pipeline { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-agent-pipeline :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-agent-pipeline button:disabled { opacity:.48; cursor:default}
.f-agent-pipeline .meter { height:5px; border-radius:4px; background:#262828; overflow:hidden}
.f-agent-pipeline .meter i { display:block; height:100%; background:var(--acc); transition:width .35s}
.f-agent-pipeline { --acc:#2fe6a7}
.f-agent-pipeline { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-agent-pipeline section { display:flex; align-items:center; gap:10px}
.f-agent-pipeline section b { margin-right:auto; font-weight:560}
.f-agent-pipeline small { font-size:12px; color:#a09fa6}
.f-agent-pipeline strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-agent-pipeline button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-agent-pipeline button:hover { background:#ffffff17; color:white}
.f-agent-pipeline svg { width:16px; height:16px}
.f-agent-pipeline button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-agent-pipeline em { font:inherit; color:inherit}
.f-agent-pipeline div { position:relative; height:162px; background:radial-gradient(#ffffff22 .8px,transparent 1px) center/13px 13px; border:1px solid #ffffff0d; border-radius:12px}
.f-agent-pipeline .paths { height:100%; width:100%}
.f-agent-pipeline path { animation:agent-pipeline-motion 1s linear infinite}
.f-agent-pipeline span { position:absolute; translate:-50% -50%; padding:13px; display:grid; background:#252529; border-radius:13px; border:1px solid #ffffff25; transition:.4s}
.f-agent-pipeline span[data-on=true] { color:#7cf5c5; background:#163b2c; box-shadow:0 0 23px #7af6c32d}
.f-agent-pipeline span small { position:absolute; top:105%; left:50%; translate:-50%; font-size:10px}
.f-agent-pipeline section>svg { color:#7cf5c5}
@keyframes agent-pipeline-motion { to { stroke-dashoffset:-44}
}
.f-agent-pipeline { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-agent-pipeline :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-agent-pipeline { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-agent-pipeline small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-agent-pipeline strong { letter-spacing:-.045em; font-weight:520}
.f-agent-pipeline b { font-weight:550}
.f-agent-pipeline input { accent-color:var(--acc)}
.f-agent-pipeline :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-agent-pipeline :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-agent-pipeline :is(input,textarea)::placeholder { color:#898f8c}
.f-agent-pipeline :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-agent-pipeline button { border-radius:8px; box-shadow:none}
.f-agent-pipeline button:hover { filter:brightness(1.16)}
.f-agent-pipeline input[type=checkbox] { accent-color:var(--acc)}
.f-agent-pipeline section svg { color:var(--acc)}
.f-agent-pipeline>section>small { font:10.5px var(--mono)}
.f-agent-pipeline>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-agent-pipeline>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-agent-pipeline>section:first-of-type>svg { color:var(--acc)}
.f-agent-pipeline section button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-agent-pipeline svg { color:var(--acc)}
.f-agent-pipeline>div { background:radial-gradient(#ffffff17 1px,transparent 1px) 0 0 / 12px 12px}
.f-agent-pipeline>small { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-agent-pipeline,.f-agent-pipeline * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Workflow />
        <b>{title}</b>
        <button onClick={() => set(v === 4 ? 0 : 1)} disabled={v > 0 && v < 4}>
          {v === 0 ? "Run flow" : v === 4 ? "Reset" : "Running"}
        </button>
      </section>
      <div>
        <svg viewBox="0 0 400 150" preserveAspectRatio="none" className="paths">
          {[35, 115].map((y) => (
            <path
              key={y}
              d={"M56 75 C135 75 123 " + y + " 200 " + y + " S260 75 344 75"}
              stroke={v >= 1 ? "#77d8b3" : "#535359"}
              strokeWidth="1.5"
              fill="none"
              strokeDasharray={v > 0 && v < 4 ? "5 6" : ""}
            />
          ))}
        </svg>
        {[<Database />, <Search />, <FileText />, <Sparkles />].map(
          (icon, i) => (
            <span
              key={i}
              style={{
                left: [14, 50, 50, 86][i] + "%",
                top: [50, 23, 77, 50][i] + "%",
              }}
              data-on={v > [0, 1, 1, 2][i]}
            >
              {icon}
              <small>{labels[i]}</small>
            </span>
          ),
        )}
      </div>
      <small>
        {
          [
            "Ready to run",
            "Reading inputs",
            "Running two agents",
            "Combining results",
            "Run complete",
          ][v]
        }
      </small>
      <Meter v={v / 4} />
    </div>
  );
}
