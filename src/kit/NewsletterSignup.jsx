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
function Mail(props) {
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
          d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z"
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
          d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-9a2.5 2.5 0 0 1 2.5 -2.5Z" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M3.5 6.5 12 13l8.5-6.5" />
      </g>
      <path d="M16.5 6.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z" />
    </BridleIcon>
  );
}

export default function NewsletterSignup({
  title = "Studio updates",
  onSubmit,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-newsletter-signup">
      <style>{`
.f-newsletter-signup { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-newsletter-signup * { box-sizing:border-box}
 .f-newsletter-signup :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-newsletter-signup button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-newsletter-signup button:active { scale:.96}
 .f-newsletter-signup { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-newsletter-signup :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-newsletter-signup button:disabled { opacity:.48; cursor:default}
.f-newsletter-signup { --acc:#ff995b}
.f-newsletter-signup { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-newsletter-signup { flex-direction:column; align-items:stretch}
.f-newsletter-signup strong { font-size:23px; letter-spacing:-.04em}
.f-newsletter-signup small { color:#b0b1bc}
.f-newsletter-signup section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-newsletter-signup p { margin:0}
.f-newsletter-signup a { color:#8ab3ff}
.f-newsletter-signup img { width:100%; object-fit:cover; border-radius:10px}
.f-newsletter-signup button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-newsletter-signup input,.f-newsletter-signup select,.f-newsletter-signup textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-newsletter-signup label { display:grid; gap:8px; width:100%}
.f-newsletter-signup form { display:grid; gap:10px}
.f-newsletter-signup { letter-spacing:-.018em; font-size:13px}
.f-newsletter-signup input,.f-newsletter-signup select,.f-newsletter-signup textarea { outline-offset:2px; accent-color:var(--acc)}
.f-newsletter-signup :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-newsletter-signup button:disabled { opacity:.55; cursor:default}
.f-newsletter-signup { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-newsletter-signup strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-newsletter-signup button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-newsletter-signup button:hover { filter:brightness(1.15); translate:0 -1px}
.f-newsletter-signup :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-newsletter-signup input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-newsletter-signup input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-newsletter-signup input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-newsletter-signup small { color:#b0b0bc}
.f-newsletter-signup { background:radial-gradient(ellipse at 60% -50%,#8c442a,transparent 75%),#1c1918; padding:24px}
.f-newsletter-signup>svg { color:#ffae79; width:29px; height:29px}
.f-newsletter-signup form button { background:#ff9560; color:#211511; font-weight:600}
.f-newsletter-signup>div { display:flex; align-items:center; justify-content:space-between; color:#ffaf80}
.f-newsletter-signup span { font-size:34px; line-height:1; transform:rotate(-12deg)}
.f-newsletter-signup strong { font:italic 32px Georgia; letter-spacing:-.05em}
.f-newsletter-signup { background:repeating-linear-gradient(120deg,#ffc8a005 0 1px,transparent 1px 5px),radial-gradient(ellipse at 110% -20%,#b04c1c,transparent 60%),#211a18}
.f-newsletter-signup { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-newsletter-signup :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-newsletter-signup { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-newsletter-signup small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-newsletter-signup strong { letter-spacing:-.045em; font-weight:520}
.f-newsletter-signup b { font-weight:550}
.f-newsletter-signup input { accent-color:var(--acc)}
.f-newsletter-signup :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-newsletter-signup :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-newsletter-signup :is(input,textarea)::placeholder { color:#898f8c}
.f-newsletter-signup :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-newsletter-signup button { border-radius:8px; box-shadow:none}
.f-newsletter-signup button:hover { filter:brightness(1.16)}
.f-newsletter-signup input[type=checkbox] { accent-color:var(--acc)}
.f-newsletter-signup section svg { color:var(--acc)}
.f-newsletter-signup>section>small { font:10.5px var(--mono)}
.f-newsletter-signup .etch { position:absolute; inset:auto -8% -20% auto; width:94%; height:auto; z-index:-1; opacity:.48; color:var(--acc); pointer-events:none}
.f-newsletter-signup { overflow:hidden}
.f-newsletter-signup strong { font:italic 31px Georgia; letter-spacing:-.05em}
.f-newsletter-signup form button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-newsletter-signup .etch { top:-20%; left:33%; width:85%}
 @media(prefers-reduced-motion:reduce) { .f-newsletter-signup,.f-newsletter-signup * { animation:none!important; transition:none!important}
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
      <div>
        <Mail />
        <span>✳</span>
      </div>
      <strong>{v ? "Thank you!" : title}</strong>
      {!v && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await onSubmit?.(e.target.email.value);
            set(1);
          }}
        >
          <input
            type="email"
            aria-label="Email"
            placeholder="Email address"
            name="email"
            required
          />
          <button>Subscribe</button>
        </form>
      )}
    </div>
  );
}
