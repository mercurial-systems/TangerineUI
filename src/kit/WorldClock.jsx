"use client";
import React, { useState, useEffect } from "react";

export default function WorldClock({ zone = "Asia/Tokyo" } = {}) {
  const [v, set] = useState(Date.now);
  useEffect(() => {
    let id = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = new Date(v)
    .toLocaleTimeString("en-GB", { timeZone: zone })
    .split(":")
    .map(Number);
  return (
    <div className="f-world-clock">
      <style>{`
.f-world-clock { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-world-clock * { box-sizing:border-box}
 .f-world-clock :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-world-clock button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-world-clock button:active { scale:.96}
 .f-world-clock { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-world-clock :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-world-clock button:disabled { opacity:.48; cursor:default}
.f-world-clock { --acc:#e6c77b}
.f-world-clock { display:flex; flex-direction:column; align-items:stretch; width:min(300px,92%); padding:21px; gap:13px; border-radius:13px; color:#fafafb; background:linear-gradient(130deg,#0d0e0f,#161618); border:1px solid #ffffff19; box-shadow:0 14px 35px #0004,inset 0 1px #ffffff08; font-size:13px; letter-spacing:-.015em}
.f-world-clock section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-world-clock strong { font-size:23px; letter-spacing:-.045em; font-weight:550}
.f-world-clock small { font-size:12px; color:#aaaab3}
.f-world-clock { flex-direction:row; align-items:center; gap:17px}
.f-world-clock section { display:grid; gap:3px}
.f-world-clock div { width:65px; aspect-ratio:1; border-radius:50%; background:radial-gradient(#131316 62%,transparent 63%),repeating-conic-gradient(#ddd 0deg 2deg,#232324 3deg 30deg); position:relative}
.f-world-clock i { position:absolute; bottom:50%; left:50%; width:2px; height:30%; background:white; transform-origin:bottom}
.f-world-clock i:first-child { height:20%}
.f-world-clock i:last-child { height:38%; background:#ff793e; width:1px}
.f-world-clock strong { font-size:20px}
.f-world-clock { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-world-clock :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-world-clock { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-world-clock small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-world-clock strong { letter-spacing:-.045em; font-weight:520}
.f-world-clock b { font-weight:550}
.f-world-clock input { accent-color:var(--acc)}
.f-world-clock>section:first-of-type b,.f-world-clock>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-world-clock>section strong { font-size:29px}
.f-world-clock>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-world-clock>svg { overflow:visible}
.f-world-clock>div { border:1px solid var(--ln3); background:radial-gradient(#090909 60%,transparent 61%),repeating-conic-gradient(#e6c77b 0 1deg,transparent 1deg 30deg); box-shadow:none}
.f-world-clock>div i:last-child { background:var(--acc)}
.f-world-clock section strong { font:17px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-world-clock,.f-world-clock * { animation:none!important; transition:none!important}
}

`}</style>
      <div>
        {[time[0] * 30 + time[1] / 2, time[1] * 6, time[2] * 6].map((a, i) => (
          <i key={i} style={{ rotate: a + "deg" }} />
        ))}
      </div>
      <section>
        <small>{zone}</small>
        <strong>
          {new Date(v).toLocaleTimeString("en-US", { timeZone: zone })}
        </strong>
      </section>
    </div>
  );
}
