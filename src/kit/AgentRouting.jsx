"use client";
import React, { useState } from "react";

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
const Workflow = (props) => (
  <BridleIcon {...props}>
    <path d="M4.5 3h4a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-3a1.5 1.5 0 0 1 1.5 -1.5ZM15.5 15h4a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-3a1.5 1.5 0 0 1 1.5 -1.5ZM14.5 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM10 6h4.5M6.5 9v6.5a2 2 0 0 0 2 2H14" />
  </BridleIcon>
);
const ArrowDown = (props) => (
  <BridleIcon {...props}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </BridleIcon>
);
function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

export default function AgentRouting({} = {}) {
  const [v, set] = useState("Invoice question");
  return (
    <div className="f-agent-routing">
      <style>{`
.f-agent-routing { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-routing * { box-sizing:border-box}
 .f-agent-routing :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-routing button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-routing button:active { scale:.96}
 .f-agent-routing { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-agent-routing :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-agent-routing button:disabled { opacity:.48; cursor:default}
.f-agent-routing svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-agent-routing .identicon rect:not(:first-child) { fill:var(--acc)}
.f-agent-routing { --acc:#b7a3ff}
.f-agent-routing { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-agent-routing section,.f-agent-routing header,.f-agent-routing form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-agent-routing section b { margin-right:auto; font-weight:550}

.f-agent-routing small { color:#aaaab5; font-size:12px}

.f-agent-routing svg { width:17px; height:17px; color:var(--acc)}

.f-agent-routing button,.f-agent-routing a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-agent-routing button:hover,.f-agent-routing a:hover { background:#ffffff20}

.f-agent-routing button:disabled { opacity:.5}

.f-agent-routing button[aria-pressed=true],.f-agent-routing button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-agent-routing input,.f-agent-routing textarea,.f-agent-routing select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-agent-routing p,.f-agent-routing pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-agent-routing summary { cursor:pointer}

.f-agent-routing progress { width:100%; accent-color:#ff7941; height:9px}

.f-agent-routing article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-agent-routing input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-agent-routing { letter-spacing:-.015em}
.f-agent-routing section b { font-weight:560}
.f-agent-routing small { font-size:11.5px}
.f-agent-routing section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-agent-routing>b { align-self:center; background:#1b372d; border:1px solid #62d69f42; color:#91e5b7; padding:7px 14px; border-radius:16px; font-weight:500}
.f-agent-routing>svg { align-self:center; color:#aaa}
.f-agent-routing { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-agent-routing :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-agent-routing { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-agent-routing small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-agent-routing strong { letter-spacing:-.045em; font-weight:520}
.f-agent-routing b { font-weight:550}
.f-agent-routing input { accent-color:var(--acc)}
.f-agent-routing :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-agent-routing :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-agent-routing :is(input,textarea)::placeholder { color:#898f8c}
.f-agent-routing :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-agent-routing button { border-radius:8px; box-shadow:none}
.f-agent-routing button:hover { filter:brightness(1.16)}
.f-agent-routing input[type=checkbox] { accent-color:var(--acc)}
.f-agent-routing section svg { color:var(--acc)}
.f-agent-routing>section>small { font:10.5px var(--mono)}
.f-agent-routing>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-agent-routing>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-agent-routing>section:first-of-type>svg { color:var(--acc)}
.f-agent-routing>b { background:#191c1b; color:var(--acc); border-radius:8px; display:flex; align-items:center; gap:9px}
.f-agent-routing input { font:13px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-agent-routing,.f-agent-routing * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Workflow />
        <b>Route request</b>
      </section>
      <input
        placeholder="Try invoice or bug"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <ArrowDown />
      <b>
        <Identicon
          address={
            /invoice|pay/i.test(v)
              ? "Billing"
              : /bug|error/i.test(v)
                ? "Engineering"
                : "Support"
          }
          size={23}
        />
        {/invoice|pay/i.test(v)
          ? "Billing"
          : /bug|error/i.test(v)
            ? "Engineering"
            : "General support"}
      </b>
    </div>
  );
}
