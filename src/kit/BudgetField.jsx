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
function Wallet(props) {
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
          d="M6 7.5h12a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1 -2.5 2.5h-12a2.5 2.5 0 0 1 -2.5 -2.5v-7.5a2.5 2.5 0 0 1 2.5 -2.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M16 11.5h4a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-1.5a1.5 1.5 0 0 1 1.5 -1.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M7 3h8a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M6 7.5h12a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1 -2.5 2.5h-12a2.5 2.5 0 0 1 -2.5 -2.5v-7.5a2.5 2.5 0 0 1 2.5 -2.5Z" />
      </g>
      <path d="M16 11.5h4a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1 -1.5 1.5h-4a1.5 1.5 0 0 1 -1.5 -1.5v-1.5a1.5 1.5 0 0 1 1.5 -1.5Z" />
      <path d="M17 13.75h.01" strokeWidth="1.8" />
    </BridleIcon>
  );
}

export default function BudgetField({
  label = "Budget ($)",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-budget-field">
      <style>{`
.f-budget-field { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-budget-field * { box-sizing:border-box}
 .f-budget-field :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-budget-field button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-budget-field button:active { scale:.96}
 .f-budget-field { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-budget-field :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-budget-field button:disabled { opacity:.48; cursor:default}
.f-budget-field { --acc:#2fe6a7}
.f-budget-field { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-budget-field small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-budget-field strong { letter-spacing:-.045em; font-weight:520}
.f-budget-field b { font-weight:550}
.f-budget-field input { accent-color:var(--acc)}
.f-budget-field :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-budget-field :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-budget-field :is(input,textarea)::placeholder { color:#898f8c}
.f-budget-field :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-budget-field { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-budget-field label { display:grid; gap:13px; min-width:0}
.f-budget-field label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-budget-field input { width:100%; padding:11px; font-size:14px}
.f-budget-field svg { color:var(--acc)}
.f-budget-field label input[type=number] { font:500 30px system-ui; letter-spacing:-.04em; padding:0; background:none; border:0}
.f-budget-field label { border-bottom:1px solid var(--ln2); padding-bottom:8px}
 @media(prefers-reduced-motion:reduce) { .f-budget-field,.f-budget-field * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <Wallet size={16} />
          {label}
        </span>
        <input
          type="number"
          placeholder="0.00"
          min="0"
          step="10"
          onChange={onChange}
          {...inputProps}
        />
      </label>
    </div>
  );
}
