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
const CircleAlert = (props) => (
  <BridleIcon {...props}>
    <path d="M15.67 3.13L20.87 8.33L20.87 15.67L15.67 20.87L8.33 20.87L3.13 15.67L3.13 8.33L8.33 3.13ZM9 9l6 6M15 9l-6 6" />
  </BridleIcon>
);
const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BridleIcon>
);

export default function ErrorAlert({
  message = "Upload failed",
  onDismiss,
  description = "Check the file and try again.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-error-alert">
      <style>{`
.f-error-alert { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-error-alert * { box-sizing:border-box}
 .f-error-alert :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-error-alert button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-error-alert button:active { scale:.96}
 .f-error-alert { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-error-alert :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-error-alert button:disabled { opacity:.48; cursor:default}
.f-error-alert { --acc:#ff7789}
.f-error-alert { width:min(326px,92%)}
.f-error-alert section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:error-alert-motion .3s}
.f-error-alert section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-error-alert section div { display:grid; gap:4px; font-size:13px}
.f-error-alert section b { font-weight:560}
.f-error-alert small { color:var(--t4); font-size:12px}
.f-error-alert button { color:var(--t4); padding:6px; margin-left:auto}
.f-error-alert>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes error-alert-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-error-alert section { background:#140b0c; border-color:#ff778955}
.f-error-alert b { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-error-alert,.f-error-alert * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="alert">
          <CircleAlert color="#db3643" />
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
