"use client";
import React from "react";

export default function TiltPanel({ children = "Move your pointer" } = {}) {
  return (
    <div className="f-tilt-panel">
      <style>{`
.f-tilt-panel { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-tilt-panel * { box-sizing:border-box}
 .f-tilt-panel :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-tilt-panel button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-tilt-panel button:active { scale:.96}
 .f-tilt-panel { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-tilt-panel :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-tilt-panel button:disabled { opacity:.48; cursor:default}
.f-tilt-panel { --acc:#ff995b}
.f-tilt-panel div { width:210px; height:140px; border-radius:20px; background:linear-gradient(130deg,#ffa478,#f65322); color:white; display:grid; place-items:center; box-shadow:0 10px 24px #e83b182f; transition:.1s}
.f-tilt-panel div { width:240px; height:158px; background:repeating-radial-gradient(ellipse at 70% 130%,transparent 0 8px,#ffffff50 9px,transparent 10px),radial-gradient(ellipse at 85% 15%,#ffc597,#e75f37 52%,#77191e); place-items:end start; padding:19px; letter-spacing:-.04em; font-size:18px; box-shadow:inset 0 1px #fff5,0 12px 30px #e8502421}
.f-tilt-panel .etch { position:absolute; inset:auto -8% -20% auto; width:94%; height:auto; z-index:-1; opacity:.48; color:var(--acc); pointer-events:none}
.f-tilt-panel>div { position:relative; transform-style:flat; clip-path:inset(0 round 14px); background:#100b08; border:1px solid #fda76755; isolation:isolate; overflow:hidden; font:500 19px system-ui; color:#ffe3c7}
.f-tilt-panel>div .etch { width:130%; opacity:.7}
.f-tilt-panel>div .etch { opacity:.43}
 @media(prefers-reduced-motion:reduce) { .f-tilt-panel,.f-tilt-panel * { animation:none!important; transition:none!important}
}

`}</style>
      <div
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform =
            "perspective(400px) rotateY(" +
            ((e.clientX - b.left) / b.width - 0.5) * 40 +
            "deg) rotateX(" +
            (0.5 - (e.clientY - b.top) / b.height) * 40 +
            "deg)";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
      >
        <svg className="etch" aria-hidden="true" viewBox="0 0 300 130">
          {Array.from({ length: 46 }, (_, n) => (
            <ellipse
              key={n}
              cx={95 + n * 4}
              cy={76 + 25 * Math.cos(n * 0.13)}
              rx={76}
              ry={40}
              transform={"rotate(" + n * 3 + " " + (95 + n * 4) + " 76)"}
              stroke="currentColor"
              strokeWidth=".6"
              fill="none"
            />
          ))}
        </svg>
        {children}
      </div>
    </div>
  );
}
