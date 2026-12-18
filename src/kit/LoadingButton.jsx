"use client";
import React, { useState } from "react";
import { LoaderCircle, ArrowRight } from "lucide-react";

export default function LoadingButton({
  label = "Submit",
  action = () => new Promise((r) => setTimeout(r, 1500)),
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-loading-button">
      <style>{`
.f-loading-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-loading-button * { box-sizing:border-box}
 .f-loading-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-loading-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-loading-button button:active { scale:.96}
 .f-loading-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-loading-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-loading-button button:disabled { opacity:.48; cursor:default}
.f-loading-button { --acc:#91dafa}
.f-loading-button button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-loading-button svg { animation:loading-button-motion 1s linear infinite}
@keyframes loading-button-motion { to { rotate:360deg}
}
.f-loading-button button { background:#eeeff2; color:#0d0e0f; font-weight:600; min-width:142px; justify-content:center; min-height:46px; transition:.3s}
.f-loading-button button:disabled { background:#39383d; color:white}
.f-loading-button button:not(:disabled) svg { animation:none; width:17px; height:17px}
.f-loading-button { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-loading-button :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-loading-button button { background:var(--ice); border-radius:9px; color:#03151e; box-shadow:none; font-size:14px}
.f-loading-button button:disabled { background:#13232b; color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-loading-button,.f-loading-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        disabled={!!v}
        onClick={async () => {
          set(true);
          try {
            await action();
          } finally {
            set(false);
          }
        }}
      >
        {v ? (
          <LoaderCircle />
        ) : (
          <>
            {label}
            <ArrowRight />
          </>
        )}
      </button>
    </div>
  );
}
