"use client";
import React from "react";

export default function Marquee({ text = "Design • Code • Create •" } = {}) {
  return (
    <div className="f-marquee">
      <style>{`
.f-marquee { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-marquee * { box-sizing:border-box}
 .f-marquee :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-marquee button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-marquee button:active { scale:.96}
 .f-marquee { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-marquee :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-marquee button:disabled { opacity:.48; cursor:default}
.f-marquee { --acc:#ff793e}
.f-marquee section { width:245px; display:flex; overflow:hidden; white-space:nowrap; font-size:26px}
.f-marquee b { animation:marquee-motion 9s linear infinite; min-width:100%}
@keyframes marquee-motion { to { translate:-100%}
}
.f-marquee { color:var(--tangerine-ink,inherit)}
.f-marquee { width:100%; rotate:-7deg}
.f-marquee section { width:100%; background:#d9ff79; color:#15210c; box-shadow:0 0 0 6px #d9ff7933; padding:12px 0; font-size:32px; letter-spacing:-.055em; mask-image:linear-gradient(90deg,transparent,#000 10% 90%,transparent)}
.f-marquee:hover b { animation-play-state:paused}
.f-marquee section { background:var(--heat); color:#160900; border-block:1px solid #ffaf7e; rotate:-4deg}
.f-marquee section b { font:600 22px var(--mono); letter-spacing:-.04em; text-transform:uppercase}
.f-marquee section { background:var(--heat)!important; filter:none}
 @media(prefers-reduced-motion:reduce) { .f-marquee,.f-marquee * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        {[0, 1].map((i) => (
          <b key={i}>{text}　</b>
        ))}
      </section>
    </div>
  );
}
