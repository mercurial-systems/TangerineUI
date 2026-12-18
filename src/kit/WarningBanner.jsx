"use client";
import React, { useState } from "react";
import { TriangleAlert, X } from "lucide-react";

export default function WarningBanner({
  message = "Storage almost full",
  onDismiss,
  description = "Free up space to keep uploading.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-warning-banner">
      <style>{`
.f-warning-banner { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-warning-banner * { box-sizing:border-box}
 .f-warning-banner :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-warning-banner button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-warning-banner button:active { scale:.96}
 .f-warning-banner { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-warning-banner :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-warning-banner button:disabled { opacity:.48; cursor:default}
.f-warning-banner { --acc:#e6c77b}
.f-warning-banner { width:min(326px,92%)}
.f-warning-banner section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:warning-banner-motion .3s}
.f-warning-banner section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-warning-banner section div { display:grid; gap:4px; font-size:13px}
.f-warning-banner section b { font-weight:560}
.f-warning-banner small { color:var(--t4); font-size:12px}
.f-warning-banner button { color:var(--t4); padding:6px; margin-left:auto}
.f-warning-banner>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes warning-banner-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-warning-banner section { border-left:3px solid var(--acc); background:linear-gradient(95deg,#211b0f,#090909)}
 @media(prefers-reduced-motion:reduce) { .f-warning-banner,.f-warning-banner * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="status">
          <TriangleAlert color="#ba7809" />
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
