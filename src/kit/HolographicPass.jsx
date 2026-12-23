"use client";
import React from "react";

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
function Orbit(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M2 12a10 3 0 1 0 20 0a10 3 0 1 0 -20 0Z" />
      </g>
      <path d="M6.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0ZM2.6 12.6c1.7 2 9 2.4 13.8 1.2 2.6-.6 4.7-1.4 5.1-2.4" />
      <path d="M19 4.5h.01" strokeWidth="2.2" />
    </BridleIcon>
  );
}

export default function HolographicPass({
  name = "Studio Access",
  event = "DESIGN SUMMIT",
  number = "084",
} = {}) {
  function move(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let el = e.currentTarget,
      b = el.getBoundingClientRect(),
      x = (e.clientX - b.x) / b.width,
      y = (e.clientY - b.y) / b.height;
    for (const [k, v] of Object.entries({
      px: x * 100 + "%",
      py: y * 100 + "%",
      a: (0.5 - y) * 26 + "deg",
      b: (x - 0.5) * 32 + "deg",
    }))
      el.style.setProperty("--" + k, v);
  }
  function reset(e) {
    for (let k of ["px", "py", "a", "b"])
      e.currentTarget.style.removeProperty("--" + k);
  }
  return (
    <div className="f-holographic-pass">
      <style>{`
.f-holographic-pass { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-holographic-pass * { box-sizing:border-box}
 .f-holographic-pass :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-holographic-pass button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-holographic-pass button:active { scale:.96}
 .f-holographic-pass { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-holographic-pass :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-holographic-pass button:disabled { opacity:.48; cursor:default}
.f-holographic-pass { --acc:#dabdff}
.f-holographic-pass { perspective:700px}
.f-holographic-pass article { width:256px; aspect-ratio:1.6; border-radius:16px; box-shadow:0 14px 32px #0005,inset 0 0 0 1px #ffffff70; padding:19px; overflow:hidden; position:relative; background:radial-gradient(circle at var(--px,24%) var(--py,20%),#ffffffdf,transparent 55%),linear-gradient(122deg,#6b92ef,#f9d4ea,#98f6ff,#b797f7,#effaff); transform:rotateX(var(--a,0deg)) rotateY(var(--b,0deg)); transition:transform .3s}
.f-holographic-pass article:after { content:""; position:absolute; inset:0; background:repeating-linear-gradient(115deg,#ffffff40 0 1px,transparent 1px 4px); pointer-events:none}
.f-holographic-pass section { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; font:11px monospace}
.f-holographic-pass b { font-size:25px; letter-spacing:-.05em; display:block}
.f-holographic-pass small { font:12px monospace}
.f-holographic-pass .etch { position:absolute; inset:auto -8% -20% auto; width:94%; height:auto; z-index:-1; opacity:.48; color:var(--acc); pointer-events:none}
.f-holographic-pass article { background:radial-gradient(circle at var(--px,24%) var(--py,20%),#513861,transparent 65%),#100f13; color:white; border:1px solid #dac2ff66; box-shadow:none; isolation:isolate}
.f-holographic-pass article b { color:white}
.f-holographic-pass article section { color:#e0d4ff}
 @media(prefers-reduced-motion:reduce) { .f-holographic-pass,.f-holographic-pass * { animation:none!important; transition:none!important}
}

`}</style>
      <article onPointerMove={move} onPointerLeave={reset} tabIndex={0}>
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
        <section>
          <Orbit size={29} />
          <span>PASS / {number}</span>
        </section>
        <b>{name}</b>
        <small>{event}</small>
      </article>
    </div>
  );
}
