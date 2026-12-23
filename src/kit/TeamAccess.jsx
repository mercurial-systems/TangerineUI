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
function Users(props) {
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
          d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z"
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
          d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M13 8.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M13.5 15.2A5.5 5.5 0 0 1 21.5 19.6V20H16Z" />
      </g>
      <path d="M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM2.5 20a6.5 6.5 0 0 1 13 0Z" />
    </BridleIcon>
  );
}
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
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

export default function TeamAccess({
  title = "Studio",
  initial = ["Nora James", "Ken Ito", "Alex Park"],
  onInvite,
  onRole,
} = {}) {
  const [members, set] = useState(initial);
  return (
    <div className="f-team-access">
      <style>{`
.f-team-access { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-team-access * { box-sizing:border-box}
 .f-team-access :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-team-access button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-team-access button:active { scale:.96}
 .f-team-access { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-team-access :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-team-access button:disabled { opacity:.48; cursor:default}
.f-team-access svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-team-access .identicon rect:not(:first-child) { fill:var(--acc)}
.f-team-access { --acc:#b7a3ff}
.f-team-access { background:#151517; color:#f6f6f8; width:min(94%,600px); border-radius:21px; box-shadow:0 16px 48px #0005,inset 0 0 0 1px #ffffff17; padding:23px; flex-direction:column; align-items:stretch; gap:18px; font-size:13px; letter-spacing:-.015em}
.f-team-access section { display:flex; align-items:center; gap:10px}
.f-team-access section b { margin-right:auto; font-weight:560}
.f-team-access small { font-size:12px; color:#a09fa6}
.f-team-access strong { font-size:31px; letter-spacing:-.046em; font-weight:540}
.f-team-access button { color:#ccc; background:#ffffff08; display:flex; align-items:center; justify-content:center; gap:7px; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; font-size:12px}
.f-team-access button:hover { background:#ffffff17; color:white}
.f-team-access svg { width:16px; height:16px}
.f-team-access button[aria-pressed=true] { background:#fafafa; color:#15151a}
.f-team-access em { font:inherit; color:inherit}
.f-team-access { max-height:310px; overflow:auto}
.f-team-access span { display:grid; place-items:center; border-radius:50%; width:32px; height:32px; color:#15151a}
.f-team-access section b { overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
.f-team-access form { display:flex; gap:8px}
.f-team-access input { min-width:0; flex:1; background:#101011; border-radius:9px; padding:11px; border:1px solid #38383d}
.f-team-access form button { background:white; color:black}
.f-team-access select { border:none; background:#212126; padding:7px; border-radius:7px; font-size:12px}
.f-team-access { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-team-access :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-team-access { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-team-access small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-team-access strong { letter-spacing:-.045em; font-weight:520}
.f-team-access b { font-weight:550}
.f-team-access input { accent-color:var(--acc)}
.f-team-access :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-team-access :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-team-access :is(input,textarea)::placeholder { color:#898f8c}
.f-team-access :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-team-access button { border-radius:8px; box-shadow:none}
.f-team-access button:hover { filter:brightness(1.16)}
.f-team-access input[type=checkbox] { accent-color:var(--acc)}
.f-team-access section svg { color:var(--acc)}
.f-team-access>section>small { font:10.5px var(--mono)}
.f-team-access>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-team-access>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-team-access>section:first-of-type>svg { color:var(--acc)}
.f-team-access form button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-team-access select { font:11px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-team-access,.f-team-access * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Users />
        <b>Share {title}</b>
        <small>{members.length} members</small>
      </section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const address = e.target.email.value;
          set([...members, address]);
          onInvite?.(address);
          e.target.reset();
        }}
      >
        <input
          placeholder="Email address"
          aria-label="Email"
          type="email"
          name="email"
          required
        />
        <button>
          Invite <ArrowUpRight />
        </button>
      </form>
      {members.map((m, i) => (
        <section key={i}>
          <Identicon address={m} size={28} />
          <b>{m}</b>
          <select
            aria-label={"Role for " + m}
            defaultValue={i ? "Viewer" : "Editor"}
            onChange={(e) => onRole?.(m, e.target.value)}
          >
            <option>Editor</option>
            <option>Viewer</option>
            <option>Admin</option>
          </select>
        </section>
      ))}
    </div>
  );
}
