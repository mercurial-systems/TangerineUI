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
const Nfc = (props) => (
  <BridleIcon {...props}>
    <path d="M4.2 7h8.6a2.2 2.2 0 0 1 2.2 2.2v5.6a2.2 2.2 0 0 1 -2.2 2.2h-8.6a2.2 2.2 0 0 1 -2.2 -2.2v-5.6a2.2 2.2 0 0 1 2.2 -2.2ZM5.3 10h1.9a0.8 0.8 0 0 1 0.8 0.8v1.2a0.8 0.8 0 0 1 -0.8 0.8h-1.9a0.8 0.8 0 0 1 -0.8 -0.8v-1.2a0.8 0.8 0 0 1 0.8 -0.8ZM17.5 9a4 4 0 0 1 0 6M20.3 6.8a7.5 7.5 0 0 1 0 10.4" />
  </BridleIcon>
);
const Cpu = (props) => (
  <BridleIcon {...props}>
    <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3M8.5 6h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1 -2.5 2.5h-7a2.5 2.5 0 0 1 -2.5 -2.5v-7a2.5 2.5 0 0 1 2.5 -2.5ZM12 8.6Q12.95 11.05 15.4 12Q12.95 12.95 12 15.4Q11.05 12.95 8.6 12Q11.05 11.05 12 8.6Z" />
  </BridleIcon>
);

export default function PaymentCard({
  bank = "Tangerine",
  digits = "9302",
  name = "Avery Lee",
  expiry = "12/30",
} = {}) {
  return (
    <div className="f-payment-card">
      <style>{`
.f-payment-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-payment-card * { box-sizing:border-box}
 .f-payment-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-payment-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-payment-card button:active { scale:.96}
 .f-payment-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-payment-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-payment-card button:disabled { opacity:.48; cursor:default}
.f-payment-card { --acc:#b6a5ff}
.f-payment-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-payment-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-payment-card strong { letter-spacing:-.045em; font-weight:520}
.f-payment-card b { font-weight:550}
.f-payment-card input { accent-color:var(--acc)}
.f-payment-card { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-payment-card section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-payment-card a { color:var(--tx); text-decoration:none}
.f-payment-card a:hover { color:var(--acc)}
.f-payment-card strong { font-size:24px}
.f-payment-card img { object-fit:cover; width:100%; border-radius:7px}
.f-payment-card .etch { position:absolute; inset:auto -8% -20% auto; width:94%; height:auto; z-index:-1; opacity:.48; color:var(--acc); pointer-events:none}
.f-payment-card { height:182px; background:#0c0b10; justify-content:space-between}
.f-payment-card strong { font:16px var(--mono); letter-spacing:.065em}
.f-payment-card section:last-child { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-payment-card>svg:not(.etch) { color:var(--acc)}
.f-payment-card strong { font-size:clamp(12px,3vw,16px)}
 @media(prefers-reduced-motion:reduce) { .f-payment-card,.f-payment-card * { animation:none!important; transition:none!important}
}

`}</style>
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
        {bank}
        <Nfc />
      </section>
      <Cpu />
      <strong>•••• •••• •••• {digits}</strong>
      <section>
        {name}
        <b>{expiry}</b>
      </section>
    </div>
  );
}
