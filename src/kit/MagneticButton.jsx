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
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
  </BridleIcon>
);

export default function MagneticButton({ label = "Explore", onClick } = {}) {
  function move(e) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget,
      b = el.getBoundingClientRect();
    el.style.setProperty(
      "--tx",
      (e.clientX - b.left - b.width / 2) * 0.28 + "px",
    );
    el.style.setProperty(
      "--ty",
      (e.clientY - b.top - b.height / 2) * 0.46 + "px",
    );
  }
  function reset(e) {
    for (const k of ["--tx", "--ty"]) e.currentTarget.style.removeProperty(k);
  }
  return (
    <div className="f-magnetic-button">
      <style>{`
.f-magnetic-button { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-magnetic-button * { box-sizing:border-box}
 .f-magnetic-button :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-magnetic-button button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-magnetic-button button:active { scale:.96}
 .f-magnetic-button { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-magnetic-button :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-magnetic-button button:disabled { opacity:.48; cursor:default}
.f-magnetic-button { --acc:#b7a3ff}
.f-magnetic-button button { display:inline-flex; align-items:center; justify-content:center; gap:9px; min-height:42px; padding:0 16px; border-radius:11px; border:1px solid var(--ln3); background:var(--p1); color:var(--tx); font:540 14px "Inter Variable",Inter,system-ui; letter-spacing:-.02em; transition:background .2s,color .2s,border-color .2s,transform .25s}
.f-magnetic-button button:hover { border-color:#ffffff60; background:#181919}
.f-magnetic-button button svg { width:17px; height:17px; transition:.3s}
.f-magnetic-button button[aria-pressed=true] { background:var(--acc); border-color:var(--acc); color:var(--ink)}
.f-magnetic-button button { padding:22px}
.f-magnetic-button span { display:flex; pointer-events:none; gap:12px; align-items:center; border-radius:60px; background:linear-gradient(135deg,#f0efff,#c0b2ff); padding:15px 24px; box-shadow:0 10px 30px #886aff20; transition:transform .55s cubic-bezier(.2,1.8,.4,1); transform:translate(var(--tx,0),var(--ty,0))}
.f-magnetic-button button:hover span { transition-duration:.18s}
.f-magnetic-button svg { transition:.3s}
.f-magnetic-button button:hover svg { rotate:45deg}
.f-magnetic-button button,.f-magnetic-button button:hover { border:0; background:none; padding:12px}
.f-magnetic-button button span { background:var(--acc); border-radius:10px; color:#161023; box-shadow:none}
.f-magnetic-button button svg { rotate:0deg}
.f-magnetic-button button:hover svg { rotate:45deg}
 @media(prefers-reduced-motion:reduce) { .f-magnetic-button,.f-magnetic-button * { animation:none!important; transition:none!important}
}

`}</style>
      <button onPointerMove={move} onPointerLeave={reset} onClick={onClick}>
        <span>
          {label}
          <ArrowUpRight size={18} />
        </span>
      </button>
    </div>
  );
}
