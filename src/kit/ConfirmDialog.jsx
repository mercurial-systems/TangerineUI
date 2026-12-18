"use client";
import React from "react";
import { SlidersHorizontal } from "lucide-react";

export default function ConfirmDialog({
  title = "Apply these changes?",
  onConfirm,
} = {}) {
  const ref = React.useRef();
  return (
    <div className="f-confirm-dialog">
      <style>{`
.f-confirm-dialog { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-confirm-dialog * { box-sizing:border-box}
 .f-confirm-dialog :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-confirm-dialog button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-confirm-dialog button:active { scale:.96}
 .f-confirm-dialog { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-confirm-dialog :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-confirm-dialog button:disabled { opacity:.48; cursor:default}
.f-confirm-dialog { --acc:#2fe6a7}
.f-confirm-dialog button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-confirm-dialog dialog { border:none; padding:24px; border-radius:16px}
.f-confirm-dialog dialog button { display:inline-flex; margin:4px}
.f-confirm-dialog dialog::backdrop { background:#0005}
.f-confirm-dialog>button { background:linear-gradient(#343437,#232327); border:1px solid #ffffff21; padding:13px 20px}
.f-confirm-dialog dialog[open] { background:#0d0e0f; color:white; border:1px solid #ffffff1a; box-shadow:0 30px 90px #000b; border-radius:13px; width:min(354px,90vw); padding:26px}
.f-confirm-dialog dialog[open] button { background:#2d2d31; color:#fff; justify-content:center; width:calc(50% - 8px); padding:10px 12px}
.f-confirm-dialog dialog[open] button:last-child { background:#bfaffb; color:#201d28}
.f-confirm-dialog dialog::backdrop { backdrop-filter:blur(6px); background:#0008}
.f-confirm-dialog dialog h3 { font-size:20px; letter-spacing:-.04em; font-weight:540; margin:16px 0 23px}
.f-confirm-dialog dialog>svg { color:#b89cff; background:#baa0ff14; padding:10px; width:43px; height:43px; border-radius:13px}
.f-confirm-dialog { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-confirm-dialog :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-confirm-dialog>button,.f-confirm-dialog dialog { background:#090909; color:var(--tx); border:1px solid var(--ln2); box-shadow:none}
.f-confirm-dialog dialog>svg { color:var(--acc)}
.f-confirm-dialog dialog button:last-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
 @media(prefers-reduced-motion:reduce) { .f-confirm-dialog,.f-confirm-dialog * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={() => ref.current.showModal()}>
        <SlidersHorizontal size={16} />
        Review changes
      </button>
      <dialog ref={ref}>
        <SlidersHorizontal />
        <h3>{title}</h3>
        <button onClick={() => ref.current.close()}>Cancel</button>
        <button
          onClick={() => {
            ref.current.close();
            onConfirm?.();
          }}
        >
          Confirm
        </button>
      </dialog>
    </div>
  );
}
