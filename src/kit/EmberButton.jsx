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

export default function EmberButton({ label = "Generate", onClick } = {}) {
  return (
    <div className="f-ember-button">
      <style>{`
.f-ember-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-ember-button * { box-sizing:border-box}
 .f-ember-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-ember-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-ember-button button:active { scale:.96}
 .f-ember-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-ember-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-ember-button button:disabled { opacity:.48; cursor:default}
.f-ember-button { --acc:#ff793e}
.f-ember-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-ember-button button:hover { border-color:#ffffff60; background:#181919}
.f-ember-button button svg { width:17px; height:17px; transition:.3s}
.f-ember-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-ember-button button { position:relative; isolation:isolate; background:#6f341c; overflow:hidden; padding:1.5px; border-radius:50px; box-shadow:0 0 32px #fb550627,0 8px 14px #0006; transition:.35s}
.f-ember-button span { display:flex; align-items:center; gap:10px; color:#fff2e6; font-weight:550; font-size:16px; background:linear-gradient(#30170f,#100b09); padding:16px 27px; border-radius:50px; box-shadow:inset 0 0 16px #f63c091f}
.f-ember-button svg { color:#ff985d}
.f-ember-button button:before { content:""; position:absolute; inset:-160%; background:conic-gradient(transparent 28%,#ff5900 43%,#ffebc0 49%,transparent 50%,transparent 78%,#ff5900 93%,#ffebc0 99%,transparent); z-index:-1; animation:ember-button-motion 3.8s linear infinite}
.f-ember-button button:hover { scale:1.08; box-shadow:0 0 50px #fb550652}
.f-ember-button button:hover:before { animation-duration:1.3s}
@keyframes ember-button-motion { to { rotate:360deg}
}
.f-ember-button button span { background:#160b04; color:#ffc5a7; font-weight:550}
.f-ember-button button { border-radius:12px}
.f-ember-button button span { border-radius:11px}
.f-ember-button button svg { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-ember-button,.f-ember-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={onClick}>
        <span>
          <Sparkles size={18} />
          {label}
        </span>
      </button>
    </div>
  );
}
