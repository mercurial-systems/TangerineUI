"use client";
import React, { useState } from "react";

export default function GlidingTabs({
  items = ["Design", "Build", "Ship"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-gliding-tabs">
      <style>{`
.f-gliding-tabs { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-gliding-tabs * { box-sizing:border-box}
 .f-gliding-tabs :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-gliding-tabs button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-gliding-tabs button:active { scale:.96}
 .f-gliding-tabs { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-gliding-tabs :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-gliding-tabs button:disabled { opacity:.48; cursor:default}
.f-gliding-tabs { --acc:#91dafa}
.f-gliding-tabs div { display:grid; isolation:isolate; position:relative; background:#111113; padding:5px; border-radius:14px; border:1px solid #ffffff20}
.f-gliding-tabs i { background:linear-gradient(#414145,#2b2b30); position:absolute; inset:5px auto 5px 5px; border-radius:10px; box-shadow:inset 0 1px #ffffff36,0 2px 6px #0007; transition:translate .46s cubic-bezier(.2,1.28,.42,1); z-index:-1}
.f-gliding-tabs button { color:#999; padding:10px 13px; font-size:13px}
.f-gliding-tabs button[aria-pressed=true] { color:white}
.f-gliding-tabs { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-gliding-tabs :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-gliding-tabs>div { background:#090a0b; border-color:var(--ln2)}
.f-gliding-tabs>div i { background:#11232c; border:1px solid #91dafa44; box-shadow:none}
.f-gliding-tabs button[aria-selected=true],.f-gliding-tabs button[aria-pressed=true] { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-gliding-tabs,.f-gliding-tabs * { animation:none!important; transition:none!important}
}

`}</style>
      <div style={{ gridTemplateColumns: "repeat(" + items.length + ", 1fr)" }}>
        <i
          style={{
            width: "calc((100% - 10px) / " + items.length + ")",
            translate: v * 100 + "% 0",
          }}
        />
        {items.map((x, i) => (
          <button
            key={i}
            aria-pressed={i === v}
            onClick={() => {
              set(i);
              onChange?.(i);
            }}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
