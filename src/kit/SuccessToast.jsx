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
const CircleCheck = (props) => (
  <BridleIcon {...props}>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM8 12.3l2.8 2.8L16 9.5" />
  </BridleIcon>
);
const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BridleIcon>
);

export default function SuccessToast({
  message = "Changes saved",
  onDismiss,
  description = "Your changes are up to date.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-success-toast">
      <style>{`
.f-success-toast { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-success-toast * { box-sizing:border-box}
 .f-success-toast :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-success-toast button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-success-toast button:active { scale:.96}
 .f-success-toast { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-success-toast :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-success-toast button:disabled { opacity:.48; cursor:default}
.f-success-toast { --acc:#2fe6a7}
.f-success-toast { width:min(326px,92%)}
.f-success-toast section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:success-toast-motion .3s}
.f-success-toast section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-success-toast section div { display:grid; gap:4px; font-size:13px}
.f-success-toast section b { font-weight:560}
.f-success-toast small { color:var(--t4); font-size:12px}
.f-success-toast button { color:var(--t4); padding:6px; margin-left:auto}
.f-success-toast>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes success-toast-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-success-toast section { border-color:#2fe6a740}
.f-success-toast b { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-success-toast,.f-success-toast * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="status">
          <CircleCheck color="#0b995c" />
          <div>
            <b>{message}</b>
            {description && <small>{description}</small>}
          </div>
          <button
            aria-label="Dismiss"
            onClick={() => {
              set(true);
              onDismiss?.();
            }}
          >
            <X size={15} />
          </button>
        </section>
      )}
    </div>
  );
}
