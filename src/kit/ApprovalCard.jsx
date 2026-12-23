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
const ShieldCheck = (props) => (
  <BridleIcon {...props}>
    <path d="M12 2.8 19.5 5.5v6c0 4.7-3.2 8.4-7.5 9.9-4.3-1.5-7.5-5.2-7.5-9.9v-6ZM8.5 12l2.5 2.5 4.5-5" />
  </BridleIcon>
);

export default function ApprovalCard({
  action = "Publish the release notes?",
  onDecision,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-approval-card">
      <style>{`
.f-approval-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-approval-card * { box-sizing:border-box}
 .f-approval-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-approval-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-approval-card button:active { scale:.96}
 .f-approval-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-approval-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-approval-card button:disabled { opacity:.48; cursor:default}
.f-approval-card { --acc:#e6c77b}
.f-approval-card { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-approval-card section,.f-approval-card header,.f-approval-card form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-approval-card section b { margin-right:auto; font-weight:550}

.f-approval-card small { color:#aaaab5; font-size:12px}

.f-approval-card svg { width:17px; height:17px; color:var(--acc)}

.f-approval-card button,.f-approval-card a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-approval-card button:hover,.f-approval-card a:hover { background:#ffffff20}

.f-approval-card button:disabled { opacity:.5}

.f-approval-card button[aria-pressed=true],.f-approval-card button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-approval-card input,.f-approval-card textarea,.f-approval-card select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-approval-card p,.f-approval-card pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-approval-card summary { cursor:pointer}

.f-approval-card progress { width:100%; accent-color:#ff7941; height:9px}

.f-approval-card article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-approval-card input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-approval-card { letter-spacing:-.015em}
.f-approval-card section b { font-weight:560}
.f-approval-card small { font-size:11.5px}
.f-approval-card section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-approval-card { background:radial-gradient(ellipse at top left,#30291f,#19181a 75%)}
.f-approval-card section:last-child button { flex:1}
.f-approval-card p { color:#ddd4cb}
.f-approval-card { background:linear-gradient(150deg,#332b22,#19191b 66%); border-color:#ffbe7b30; gap:16px}
.f-approval-card section:first-of-type svg { padding:7px; color:#ffbe75; background:#ffb04a17; width:31px; height:31px; border-radius:9px}
.f-approval-card section button.primaryAI { background:#ffc987; color:#321907}
.f-approval-card { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-approval-card :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-approval-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-approval-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-approval-card strong { letter-spacing:-.045em; font-weight:520}
.f-approval-card b { font-weight:550}
.f-approval-card input { accent-color:var(--acc)}
.f-approval-card :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-approval-card :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-approval-card :is(input,textarea)::placeholder { color:#898f8c}
.f-approval-card :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-approval-card button { border-radius:8px; box-shadow:none}
.f-approval-card button:hover { filter:brightness(1.16)}
.f-approval-card input[type=checkbox] { accent-color:var(--acc)}
.f-approval-card section svg { color:var(--acc)}
.f-approval-card>section>small { font:10.5px var(--mono)}
.f-approval-card>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-approval-card>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-approval-card>section:first-of-type>svg { color:var(--acc)}
.f-approval-card { border-color:#e6c77b50}
.f-approval-card p { font-size:16px; letter-spacing:-.025em}
.f-approval-card section:last-child button:last-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
 @media(prefers-reduced-motion:reduce) { .f-approval-card,.f-approval-card * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <ShieldCheck />
        <b>Approval required</b>
      </section>
      <p>{action}</p>
      {v ? (
        <button onClick={() => set(0)}>{v} · Reset</button>
      ) : (
        <section>
          {["Decline", "Approve"].map((x) => (
            <button
              key={x}
              className={x === "Approve" ? "primaryAI" : ""}
              onClick={() => {
                set(x);
                onDecision?.(x);
              }}
            >
              {x}
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
