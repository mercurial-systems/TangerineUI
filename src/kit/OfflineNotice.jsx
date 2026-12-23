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
const WifiOff = (props) => (
  <BridleIcon {...props}>
    <path d="M3.51 10.01A12 12 0 0 1 20.49 10.01M6.34 12.84A8 8 0 0 1 17.66 12.84M9.17 15.67A4 4 0 0 1 14.83 15.67" />
    <path d="M12 18.5h.01" strokeWidth="3" />
    <path d="M4 3.5l16 17" />
  </BridleIcon>
);
const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BridleIcon>
);

export default function OfflineNotice({
  message = "You are offline",
  onDismiss,
  description = "Reconnect to continue syncing.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-offline-notice">
      <style>{`
.f-offline-notice { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-offline-notice * { box-sizing:border-box}
 .f-offline-notice :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-offline-notice button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-offline-notice button:active { scale:.96}
 .f-offline-notice { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-offline-notice :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-offline-notice button:disabled { opacity:.48; cursor:default}
.f-offline-notice { --acc:#abaead}
.f-offline-notice { width:min(326px,92%)}
.f-offline-notice section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:offline-notice-motion .3s}
.f-offline-notice section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-offline-notice section div { display:grid; gap:4px; font-size:13px}
.f-offline-notice section b { font-weight:560}
.f-offline-notice small { color:var(--t4); font-size:12px}
.f-offline-notice button { color:var(--t4); padding:6px; margin-left:auto}
.f-offline-notice>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes offline-notice-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-offline-notice section { border-style:dashed}
.f-offline-notice b { font-family:var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-offline-notice,.f-offline-notice * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="status">
          <WifiOff color="#575c66" />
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
