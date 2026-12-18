"use client";
import React, { useState } from "react";

export default function DesktopWindow({
  title = "Terminal",
  children = "$ npm run dev\n› Ready on localhost",
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-desktop-window">
      <style>{`
.f-desktop-window { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-desktop-window * { box-sizing:border-box}
 .f-desktop-window :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-desktop-window button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-desktop-window button:active { scale:.96}
 .f-desktop-window { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-desktop-window :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-desktop-window button:disabled { opacity:.48; cursor:default}
.f-desktop-window { --acc:#91dafa}
.f-desktop-window { color-scheme:dark; color:#f4f4f6; background:linear-gradient(145deg,#202023,#18181b); border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:18px; padding:18px; width:270px}
.f-desktop-window { flex-direction:column; align-items:stretch}
.f-desktop-window strong { font-size:23px; letter-spacing:-.04em}
.f-desktop-window small { color:#b0b1bc}
.f-desktop-window section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-desktop-window p { margin:0}
.f-desktop-window a { color:#8ab3ff}
.f-desktop-window img { width:100%; object-fit:cover; border-radius:10px}
.f-desktop-window { padding:10px; background:#24252a; color:white}
.f-desktop-window section { justify-content:start}
.f-desktop-window button { background:#ff6559; width:11px; height:11px; border-radius:12px}
.f-desktop-window button:nth-child(2) { background:#ffc04d}
.f-desktop-window button:nth-child(3) { background:#32cc63}
.f-desktop-window small { color:#49494f}
.f-desktop-window pre { margin:0; padding:12px; background:#121214; border-radius:9px; white-space:pre-wrap}
.f-desktop-window { letter-spacing:-.018em; font-size:13px}
.f-desktop-window input,.f-desktop-window select,.f-desktop-window textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-desktop-window :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-desktop-window button:disabled { opacity:.55; cursor:default}
.f-desktop-window { background:#131317; border-color:#444; padding:12px; width:289px}
.f-desktop-window pre { font:13px/1.75 monospace; color:#9aebc3; background:#0b0c0d; white-space:pre-wrap}
.f-desktop-window pre:after { content:"▋"; animation:desktop-window-motion 1s steps(2) infinite}
@keyframes desktop-window-motion { 50% { opacity:0}
}
.f-desktop-window { background:#060809; color:#dfebf1; border-radius:11px; padding:0; box-shadow:none}
.f-desktop-window section { background:#111415; color:var(--tx); padding:10px 13px; border-bottom:1px solid var(--ln); font:11px var(--mono)}
.f-desktop-window { overflow:hidden; gap:0}
.f-desktop-window pre { border-radius:0}
.f-desktop-window pre { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-desktop-window,.f-desktop-window * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <button aria-label="Minimize" onClick={() => set(!v)} />
        <button aria-label="Restore" onClick={() => set(false)} />
        <button aria-label="Resize" onClick={() => set(v === 2 ? 0 : 2)} />
        <small>{title}</small>
      </section>
      {v !== true && (
        <pre style={{ height: v === 2 ? 150 : 90 }}>{children}</pre>
      )}
    </div>
  );
}
