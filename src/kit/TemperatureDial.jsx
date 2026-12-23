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
function Thermometer(props) {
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
          d="M8.5 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M12 3h0a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h0a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5Z" />
      </g>
      <path d="M8.5 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM12 15V8.5M17 6h2.5M17 9.5h2.5M17 13h2.5" />
    </BridleIcon>
  );
}

export default function TemperatureDial({ onChange } = {}) {
  const [v, set] = useState(0.7);
  return (
    <div className="f-temperature-dial">
      <style>{`
.f-temperature-dial { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-temperature-dial * { box-sizing:border-box}
 .f-temperature-dial :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-temperature-dial button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-temperature-dial button:active { scale:.96}
 .f-temperature-dial { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-temperature-dial :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-temperature-dial button:disabled { opacity:.48; cursor:default}
.f-temperature-dial { --acc:#ffc674}
.f-temperature-dial { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-temperature-dial section,.f-temperature-dial header,.f-temperature-dial form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-temperature-dial section b { margin-right:auto; font-weight:550}

.f-temperature-dial small { color:#aaaab5; font-size:12px}

.f-temperature-dial svg { width:17px; height:17px; color:var(--acc)}

.f-temperature-dial button,.f-temperature-dial a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-temperature-dial button:hover,.f-temperature-dial a:hover { background:#ffffff20}

.f-temperature-dial button:disabled { opacity:.5}

.f-temperature-dial button[aria-pressed=true],.f-temperature-dial button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-temperature-dial input,.f-temperature-dial textarea,.f-temperature-dial select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-temperature-dial p,.f-temperature-dial pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-temperature-dial summary { cursor:pointer}

.f-temperature-dial progress { width:100%; accent-color:#ff7941; height:9px}

.f-temperature-dial article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-temperature-dial input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-temperature-dial input { accent-color:#ff803c}
.f-temperature-dial { letter-spacing:-.015em}
.f-temperature-dial section b { font-weight:560}
.f-temperature-dial small { font-size:11.5px}
.f-temperature-dial section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-temperature-dial input[type=range] { padding:0; appearance:none; border:0; height:8px; background:linear-gradient(90deg,#72bfff,#b397fd,#f28b88,#ffc75e); cursor:pointer; margin:11px 0}
.f-temperature-dial input::-webkit-slider-thumb { appearance:none; background:#eee; border:3px solid #fff; box-shadow:0 0 0 2px #17171a88,0 2px 9px #0007; width:18px; height:18px; border-radius:50%}
.f-temperature-dial small { display:flex; align-items:center; justify-content:space-between}
.f-temperature-dial small:before { content:"0"}
.f-temperature-dial small:after { content:"2"}
.f-temperature-dial { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-temperature-dial :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-temperature-dial { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-temperature-dial small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-temperature-dial strong { letter-spacing:-.045em; font-weight:520}
.f-temperature-dial b { font-weight:550}
.f-temperature-dial input { accent-color:var(--acc)}
.f-temperature-dial :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-temperature-dial :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-temperature-dial :is(input,textarea)::placeholder { color:#898f8c}
.f-temperature-dial :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-temperature-dial button { border-radius:8px; box-shadow:none}
.f-temperature-dial button:hover { filter:brightness(1.16)}
.f-temperature-dial input[type=checkbox] { accent-color:var(--acc)}
.f-temperature-dial section svg { color:var(--acc)}
.f-temperature-dial>section>small { font:10.5px var(--mono)}
.f-temperature-dial>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-temperature-dial>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-temperature-dial>section:first-of-type>svg { color:var(--acc)}
.f-temperature-dial input { background:linear-gradient(90deg,#91dafa,var(--acc),#ff7789); accent-color:var(--acc)}
.f-temperature-dial .ticks { height:12px; background:repeating-linear-gradient(90deg,#ffffff50 0 1px,transparent 1px 5%)}
 @media(prefers-reduced-motion:reduce) { .f-temperature-dial,.f-temperature-dial * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Thermometer />
        <b>Temperature</b>
        {v}
      </section>
      <div className="ticks" />
      <input
        type="range"
        min="0"
        max="2"
        step=".1"
        value={v}
        onChange={(e) => {
          set(+e.target.value);
          onChange?.(+e.target.value);
        }}
      />
      <small>{v < 0.5 ? "Focused" : v < 1 ? "Balanced" : "Exploratory"}</small>
    </div>
  );
}
