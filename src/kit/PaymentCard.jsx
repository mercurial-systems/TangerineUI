"use client";
import React from "react";
import { Nfc, Cpu } from "lucide-react";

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
