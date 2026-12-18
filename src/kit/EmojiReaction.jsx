"use client";
import React, { useState } from "react";

export default function EmojiReaction({
  items = ["😢", "😕", "😐", "🙂", "😍"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-emoji-reaction">
      <style>{`
.f-emoji-reaction { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-emoji-reaction * { box-sizing:border-box}
 .f-emoji-reaction :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-emoji-reaction button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-emoji-reaction button:active { scale:.96}
 .f-emoji-reaction { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-emoji-reaction :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-emoji-reaction button:disabled { opacity:.48; cursor:default}
.f-emoji-reaction { --acc:#b7a3ff}
.f-emoji-reaction { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-emoji-reaction button { font-size:24px}
.f-emoji-reaction button[aria-pressed=true] { scale:1.4; translate:0 -6px}
.f-emoji-reaction { letter-spacing:-.018em; font-size:13px}
.f-emoji-reaction input,.f-emoji-reaction select,.f-emoji-reaction textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-emoji-reaction :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-emoji-reaction button:disabled { opacity:.55; cursor:default}
.f-emoji-reaction { gap:14px; padding:14px 20px; background:#1c1c1e; border-radius:40px; width:auto}
.f-emoji-reaction button { font:26px system-ui; transition:.3s cubic-bezier(.15,1.6,.3,1); filter:saturate(.82)}
.f-emoji-reaction button:hover,.f-emoji-reaction button[aria-pressed=true] { scale:1.32; translate:0 -6px; filter:drop-shadow(0 3px 6px #e896252b)}
.f-emoji-reaction { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-emoji-reaction :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-emoji-reaction { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-emoji-reaction small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-emoji-reaction strong { letter-spacing:-.045em; font-weight:520}
.f-emoji-reaction b { font-weight:550}
.f-emoji-reaction input { accent-color:var(--acc)}
.f-emoji-reaction { padding:10px 14px; gap:9px}
.f-emoji-reaction:focus-within { border-color:var(--acc)}
.f-emoji-reaction button { border:1px solid var(--ln); border-radius:8px; filter:grayscale(.7)}
.f-emoji-reaction button:is(:hover,[aria-pressed=true]) { filter:none; background:#292332; border-color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-emoji-reaction,.f-emoji-reaction * { animation:none!important; transition:none!important}
}

`}</style>
      {items.map((x) => (
        <button
          key={x}
          aria-pressed={x === v}
          onClick={() => {
            set(x);
            onChange?.(x);
          }}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
