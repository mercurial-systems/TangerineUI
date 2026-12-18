"use client";
import React from "react";

export default function MessageScroller({
  messages = [
    "Draft the plan",
    "Creating outline",
    "Adding milestones",
    "Review dependencies",
    "Ready to share",
  ],
} = {}) {
  const ref = React.useRef(null);
  return (
    <div className="f-message-scroller">
      <style>{`
.f-message-scroller { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-message-scroller * { box-sizing:border-box}
 .f-message-scroller :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-message-scroller button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-message-scroller button:active { scale:.96}
 .f-message-scroller { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-message-scroller :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-message-scroller button:disabled { opacity:.48; cursor:default}
.f-message-scroller { --acc:#2fe6a7}
.f-message-scroller { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-message-scroller section,.f-message-scroller header,.f-message-scroller form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-message-scroller section b { margin-right:auto; font-weight:550}

.f-message-scroller small { color:#aaaab5; font-size:12px}

.f-message-scroller svg { width:17px; height:17px; color:var(--acc)}

.f-message-scroller button,.f-message-scroller a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-message-scroller button:hover,.f-message-scroller a:hover { background:#ffffff20}

.f-message-scroller button:disabled { opacity:.5}

.f-message-scroller button[aria-pressed=true],.f-message-scroller button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-message-scroller input,.f-message-scroller textarea,.f-message-scroller select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-message-scroller p,.f-message-scroller pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-message-scroller summary { cursor:pointer}

.f-message-scroller progress { width:100%; accent-color:#ff7941; height:9px}

.f-message-scroller article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-message-scroller input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-message-scroller p { padding:9px 0; border-bottom:1px solid #333}
.f-message-scroller { letter-spacing:-.015em}
.f-message-scroller section b { font-weight:560}
.f-message-scroller small { font-size:11.5px}
.f-message-scroller section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-message-scroller article { max-height:154px; background:transparent; display:flex; flex-direction:column; gap:8px; scrollbar-width:thin; padding:2px}
.f-message-scroller p { max-width:91%; width:fit-content; padding:8px 11px; background:#323239; border-radius:14px 14px 14px 2px; border:none}
.f-message-scroller p:nth-child(odd) { align-self:flex-end; border-radius:14px 14px 2px 14px; background:#3d3259}
.f-message-scroller button { align-self:center; border-radius:40px}
.f-message-scroller { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-message-scroller :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-message-scroller { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-message-scroller small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-message-scroller strong { letter-spacing:-.045em; font-weight:520}
.f-message-scroller b { font-weight:550}
.f-message-scroller input { accent-color:var(--acc)}
.f-message-scroller :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-message-scroller :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-message-scroller :is(input,textarea)::placeholder { color:#898f8c}
.f-message-scroller :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-message-scroller button { border-radius:8px; box-shadow:none}
.f-message-scroller button:hover { filter:brightness(1.16)}
.f-message-scroller input[type=checkbox] { accent-color:var(--acc)}
.f-message-scroller section svg { color:var(--acc)}
.f-message-scroller>section>small { font:10.5px var(--mono)}
.f-message-scroller article p:nth-child(odd) { background:#101111; border:1px solid var(--ln)}
.f-message-scroller article p:nth-child(even) { background:#10251d; color:#d3f7e9}
.f-message-scroller button { border-color:var(--ln2); color:var(--acc); font:11px var(--mono)}
.f-message-scroller article { max-height:146px; scrollbar-width:thin}
.f-message-scroller article p { margin-block:5px; padding-block:6px}
 @media(prefers-reduced-motion:reduce) { .f-message-scroller,.f-message-scroller * { animation:none!important; transition:none!important}
}

`}</style>
      <article ref={ref}>
        {messages.map((x, i) => (
          <p key={i}>{x}</p>
        ))}
      </article>
      <button
        onClick={() =>
          ref.current.scrollTo({
            top: ref.current.scrollHeight,
            behavior: "smooth",
          })
        }
      >
        Jump to latest ↓
      </button>
    </div>
  );
}
