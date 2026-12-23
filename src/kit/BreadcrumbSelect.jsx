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
function Folder(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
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
          d="M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5v6a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2h7.4A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
      <g mask={`url(#${id}1)`}>
        <path d="M7 7.5h10a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1Z" />
      </g>
      <path d="M3 11.5A1.5 1.5 0 0 1 4.5 10h15a1.5 1.5 0 0 1 1.5 1.5v6a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
    </BridleIcon>
  );
}
const ChevronsUpDown = (props) => (
  <BridleIcon {...props}>
    <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
  </BridleIcon>
);

export default function BreadcrumbSelect({
  items = [
    ["Home", "#"],
    ["Components", "#components"],
    ["Documentation", "#docs"],
  ],
} = {}) {
  return (
    <div className="f-breadcrumb-select">
      <style>{`
.f-breadcrumb-select { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-breadcrumb-select * { box-sizing:border-box}
 .f-breadcrumb-select :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-breadcrumb-select button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-breadcrumb-select button:active { scale:.96}
 .f-breadcrumb-select { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-breadcrumb-select :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-breadcrumb-select button:disabled { opacity:.48; cursor:default}
.f-breadcrumb-select { --acc:#bdd4ff}
.f-breadcrumb-select { width:min(260px,90%); border-radius:13px; color:#eee; background:linear-gradient(#2a2a2f,#0d0e0f); border:1px solid #ffffff20; box-shadow:0 4px 15px #0003}
.f-breadcrumb-select select { color-scheme:dark; appearance:none; width:100%; padding:15px 42px; background:none; border:none; cursor:pointer}
.f-breadcrumb-select svg { position:absolute; left:14px; pointer-events:none; color:#bfabff}
.f-breadcrumb-select svg:last-child { right:14px; left:auto; color:#aaa}
.f-breadcrumb-select { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-breadcrumb-select :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-breadcrumb-select { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-breadcrumb-select small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-breadcrumb-select strong { letter-spacing:-.045em; font-weight:520}
.f-breadcrumb-select b { font-weight:550}
.f-breadcrumb-select input { accent-color:var(--acc)}
.f-breadcrumb-select { padding:11px 14px; font:13px var(--mono)}
.f-breadcrumb-select svg { color:var(--ice)}
 @media(prefers-reduced-motion:reduce) { .f-breadcrumb-select,.f-breadcrumb-select * { animation:none!important; transition:none!important}
}

`}</style>
      <Folder size={17} />
      <select
        aria-label="Navigate"
        onChange={(e) => (location.hash = e.target.value)}
      >
        {items.map(([name, path]) => (
          <option value={path} key={path}>
            {name}
          </option>
        ))}
      </select>
      <ChevronsUpDown size={15} />
    </div>
  );
}
