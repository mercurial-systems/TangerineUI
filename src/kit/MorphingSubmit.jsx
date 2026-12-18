"use client";
import React, { useState, useEffect, useRef } from "react";
import { LoaderCircle, Check } from "lucide-react";

export default function MorphingSubmit({
  label = "Save changes",
  action = () => new Promise((resolve) => setTimeout(resolve, 1100)),
} = {}) {
  const [v, set] = useState(0);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function submit() {
    set(1);
    try {
      await action();
      set(2);
    } catch {
      set(3);
    }
    timer.current = setTimeout(() => set(0), 1450);
  }
  return (
    <div className="f-morphing-submit">
      <style>{`
.f-morphing-submit { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-morphing-submit * { box-sizing:border-box}
 .f-morphing-submit :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-morphing-submit button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-morphing-submit button:active { scale:.96}
 .f-morphing-submit { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-morphing-submit :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-morphing-submit button:disabled { opacity:.48; cursor:default}
.f-morphing-submit { --acc:#2fe6a7}
.f-morphing-submit button { background:#f8f8f8; color:#101010; width:144px; height:50px; display:grid; place-items:center; border-radius:30px; transition:all .44s cubic-bezier(.23,1.3,.33,1); font-weight:600}
.f-morphing-submit button[data-state="1"],.f-morphing-submit button[data-state="2"] { width:50px}
.f-morphing-submit button[data-state="1"] svg { animation:morphing-submit-motion .85s linear infinite}
.f-morphing-submit button[data-state="2"] { background:#82f5aa}
.f-morphing-submit button[data-state="3"] { background:#ff977a}
@keyframes morphing-submit-motion { to { rotate:360deg}
}
.f-morphing-submit { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-morphing-submit :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-morphing-submit button { border-radius:11px; background:var(--acc); box-shadow:none; color:var(--ink)}
.f-morphing-submit button:disabled { border-radius:40px}
 @media(prefers-reduced-motion:reduce) { .f-morphing-submit,.f-morphing-submit * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        disabled={v !== 0}
        onClick={submit}
        aria-label={label}
        aria-live="polite"
        data-state={v}
      >
        {v === 0 ? (
          label
        ) : v === 1 ? (
          <LoaderCircle />
        ) : v === 2 ? (
          <Check />
        ) : (
          "Retry"
        )}
      </button>
    </div>
  );
}
