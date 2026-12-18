"use client";
import React, { useState } from "react";
import { Info, X } from "lucide-react";

export default function InfoNotice({
  message = "Update available",
  onDismiss,
  description = "A new version is ready to install.",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-info-notice">
      <style>{`
.f-info-notice { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-info-notice * { box-sizing:border-box}
 .f-info-notice :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-info-notice button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-info-notice button:active { scale:.96}
 .f-info-notice { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-info-notice :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-info-notice button:disabled { opacity:.48; cursor:default}
.f-info-notice { --acc:#91dafa}
.f-info-notice { width:min(326px,92%)}
.f-info-notice section { border:1px solid var(--ln2); border-radius:11px; background:#070808; color:var(--tx); padding:15px; display:flex; align-items:center; gap:13px; width:100%; animation:info-notice-motion .3s}
.f-info-notice section>svg { color:var(--acc); width:19px; flex-shrink:0}
.f-info-notice section div { display:grid; gap:4px; font-size:13px}
.f-info-notice section b { font-weight:560}
.f-info-notice small { color:var(--t4); font-size:12px}
.f-info-notice button { color:var(--t4); padding:6px; margin-left:auto}
.f-info-notice>button { margin:auto; border:1px solid var(--ln2); border-radius:8px; padding:9px 14px}
@keyframes info-notice-motion { from { opacity:0; transform:translateY(-6px)}
}
.f-info-notice section>svg { padding:7px; background:#10202a; box-sizing:content-box; border-radius:8px}
 @media(prefers-reduced-motion:reduce) { .f-info-notice,.f-info-notice * { animation:none!important; transition:none!important}
}

`}</style>
      {v ? (
        <button onClick={() => set(false)}>Show again</button>
      ) : (
        <section role="status">
          <Info color="#225cda" />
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
