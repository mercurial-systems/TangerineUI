"use client";
import React, { useState } from "react";

export default function ImageGeneration({
  prompt = "Alpine morning",
  src = "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=420",
  onGenerate,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-image-generation">
      <style>{`
.f-image-generation { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-image-generation * { box-sizing:border-box}
 .f-image-generation :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-image-generation button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-image-generation button:active { scale:.96}
 .f-image-generation { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-image-generation :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-image-generation button:disabled { opacity:.48; cursor:default}
.f-image-generation { --acc:#ff995b}
.f-image-generation { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-image-generation section,.f-image-generation header,.f-image-generation form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-image-generation section b { margin-right:auto; font-weight:550}

.f-image-generation small { color:#aaaab5; font-size:12px}

.f-image-generation svg { width:17px; height:17px; color:var(--acc)}

.f-image-generation button,.f-image-generation a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-image-generation button:hover,.f-image-generation a:hover { background:#ffffff20}

.f-image-generation button:disabled { opacity:.5}

.f-image-generation button[aria-pressed=true],.f-image-generation button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-image-generation input,.f-image-generation textarea,.f-image-generation select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-image-generation p,.f-image-generation pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-image-generation summary { cursor:pointer}

.f-image-generation progress { width:100%; accent-color:#ff7941; height:9px}

.f-image-generation article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-image-generation input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-image-generation img { height:117px; object-fit:cover; border-radius:11px}
.f-image-generation input { flex:1}
.f-image-generation { letter-spacing:-.015em}
.f-image-generation section b { font-weight:560}
.f-image-generation small { font-size:11.5px}
.f-image-generation section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-image-generation { padding:9px; gap:8px}
.f-image-generation img { height:168px; border-radius:13px}
.f-image-generation form { padding:2px 3px 5px}
.f-image-generation input { background:transparent; border:none}
.f-image-generation form button { background:#f7efe6; color:#271c15; font-weight:560}
.f-image-generation { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-image-generation :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-image-generation { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-image-generation small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-image-generation strong { letter-spacing:-.045em; font-weight:520}
.f-image-generation b { font-weight:550}
.f-image-generation input { accent-color:var(--acc)}
.f-image-generation :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-image-generation :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-image-generation :is(input,textarea)::placeholder { color:#898f8c}
.f-image-generation :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-image-generation button { border-radius:8px; box-shadow:none}
.f-image-generation button:hover { filter:brightness(1.16)}
.f-image-generation input[type=checkbox] { accent-color:var(--acc)}
.f-image-generation section svg { color:var(--acc)}
.f-image-generation>section>small { font:10.5px var(--mono)}
.f-image-generation { padding:7px}
.f-image-generation img { height:160px; border-radius:9px; filter:saturate(.78)}
.f-image-generation form button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-image-generation form input { padding:9px}
 @media(prefers-reduced-motion:reduce) { .f-image-generation,.f-image-generation * { animation:none!important; transition:none!important}
}

`}</style>
      <img alt={prompt} src={src} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set(1);
          onGenerate?.(e.target.elements.q.value);
        }}
      >
        <input name="q" defaultValue={prompt} onChange={() => set(0)} />
        <button>{v ? "Requested" : "Generate"}</button>
      </form>
    </div>
  );
}
