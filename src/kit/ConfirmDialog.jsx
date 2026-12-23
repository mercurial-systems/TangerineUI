"use client";
import React from "react";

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
function SlidersHorizontal(props) {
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
          d="M6.8 7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM5.3 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </g>
      <path d="M6.8 7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM12.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM5.3 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0Z" />
    </BridleIcon>
  );
}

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
