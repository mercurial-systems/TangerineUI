"use client";
import React from "react";

export default function PulseRadar({ color = "#2fe6a7" } = {}) {
  return (
    <div className="f-pulse-radar">
      <style>{`
.f-pulse-radar { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pulse-radar * { box-sizing:border-box}
 .f-pulse-radar :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pulse-radar button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pulse-radar button:active { scale:.96}
 .f-pulse-radar { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pulse-radar :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pulse-radar button:disabled { opacity:.48; cursor:default}
.f-pulse-radar { --acc:#2fe6a7}
.f-pulse-radar { height:200px; gap:5px; }
.f-pulse-radar i { position:absolute; animation:pulse-radar-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); width:140px; height:140px; border:2px solid; border-radius:100%; scale:.1}
@keyframes pulse-radar-motion { to { scale:1.2; opacity:0}
}
.f-pulse-radar { width:184px; height:184px; border-radius:50%; background:repeating-radial-gradient(#112a23 0 21px,#276653 22px 23px)}
.f-pulse-radar:before { content:""; position:absolute; inset:0; border-radius:50%; background:conic-gradient(transparent 70%,#69ffc965); animation:pulse-radar-motion-sweep 3s linear infinite}
.f-pulse-radar:after { content:""; width:7px; height:7px; border-radius:50%; background:white; box-shadow:0 0 12px #55ffbe,30px -46px 0 #6afccf,-49px 13px 0 #6afccf}
.f-pulse-radar i { animation-direction:normal; animation-delay:calc(var(--i)*-.52s); border-width:1px}
@keyframes pulse-radar-motion-sweep { to { rotate:360deg}
}
.f-pulse-radar { background:linear-gradient(#2fe6a729,#2fe6a729) center/1px 100% no-repeat,linear-gradient(#2fe6a729,#2fe6a729) center/100% 1px no-repeat,repeating-radial-gradient(#06120d 0 20px,#224338 20px 21px)}
.f-pulse-radar i { border-style:dotted; box-shadow:none; outline:1px dashed #2fe6a733; outline-offset:14px}
 @media(prefers-reduced-motion:reduce) { .f-pulse-radar,.f-pulse-radar * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
