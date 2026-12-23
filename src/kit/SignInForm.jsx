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
const Fingerprint = (props) => (
  <BridleIcon {...props}>
    <path d="M5 17.5c-.5-1.6-1-3.4-1-5.5a8 8 0 0 1 16 0c0 1-.1 2-.2 3M19.4 18c-.2.7-.5 1.4-.8 2M8.5 20.5c-.6-2.3-.9-4.7-.9-8.5a4.4 4.4 0 0 1 8.8 0c0 3.2-.4 6-1.2 8.5M12 12v2.5c0 2.3.3 4.3 1 6.5" />
  </BridleIcon>
);
const EyeOff = (props) => (
  <BridleIcon {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM4 4l16 16" />
  </BridleIcon>
);
const Eye = (props) => (
  <BridleIcon {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z" />
    <path d="M12 12h.01" strokeWidth="2.6" />
  </BridleIcon>
);
const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);

export default function SignInForm({ onLogin } = {}) {
  const [visible, toggle] = useState(false);
  return (
    <div className="f-sign-in-form">
      <style>{`
.f-sign-in-form { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-sign-in-form * { box-sizing:border-box}
 .f-sign-in-form :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-sign-in-form button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-sign-in-form button:active { scale:.96}
 .f-sign-in-form { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-sign-in-form :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-sign-in-form button:disabled { opacity:.48; cursor:default}
.f-sign-in-form { --acc:#e6c77b}
.f-sign-in-form { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-sign-in-form { flex-direction:column; align-items:stretch}
.f-sign-in-form strong { font-size:23px; letter-spacing:-.04em}
.f-sign-in-form small { color:#b0b1bc}
.f-sign-in-form section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-sign-in-form p { margin:0}
.f-sign-in-form a { color:#8ab3ff}
.f-sign-in-form img { width:100%; object-fit:cover; border-radius:10px}
.f-sign-in-form button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-sign-in-form input,.f-sign-in-form select,.f-sign-in-form textarea { width:100%; border:1px solid #49494f; border-radius:9px; background:#131316; padding:10px; accent-color:#85b1ff}
.f-sign-in-form label { display:grid; gap:8px; width:100%}
.f-sign-in-form form { display:grid; gap:8px}
.f-sign-in-form { letter-spacing:-.018em; font-size:13px}
.f-sign-in-form input,.f-sign-in-form select,.f-sign-in-form textarea { outline-offset:2px; accent-color:var(--acc)}
.f-sign-in-form :is(input,textarea,select):focus-visible { outline:1px solid var(--acc)}
.f-sign-in-form button:disabled { opacity:.55; cursor:default}
.f-sign-in-form { width:min(360px,89%); padding:23px; gap:15px; border-radius:21px}
.f-sign-in-form strong { font-size:24px; font-weight:550; letter-spacing:-.045em}
.f-sign-in-form button { justify-content:center; line-height:1.35; box-shadow:none; border:1px solid #ffffff15}
.f-sign-in-form button:hover { filter:brightness(1.15); translate:0 -1px}
.f-sign-in-form :is(input,textarea,select):not([type=checkbox],[type=range]) { background:#101012; border:1px solid #ffffff16; padding:12px; border-radius:10px}
.f-sign-in-form input[type=checkbox] { appearance:none; display:inline-grid; place-items:center; width:17px; height:17px; border:1px solid #55555b; border-radius:5px; cursor:pointer}
.f-sign-in-form input[type=checkbox]:checked { background:var(--acc); border-color:var(--acc)}
.f-sign-in-form input[type=checkbox]:checked:after { content:"✓"; color:#16131f; font-size:12px}
.f-sign-in-form small { color:#b0b0bc}
.f-sign-in-form { align-items:center}
.f-sign-in-form form { width:100%; gap:12px}
.f-sign-in-form button { background:#f5f5f7; color:#15151a; font-weight:600}
.f-sign-in-form>svg { color:#b6a0ff; width:30px; height:30px}
.f-sign-in-form { background:radial-gradient(circle at 50% 0%,#38304d,transparent 44%),#19191d}
.f-sign-in-form>svg { filter:drop-shadow(0 0 8px #ad86ff80)}
.f-sign-in-form form div { position:relative}
.f-sign-in-form form div input { width:100%; padding-right:46px!important}
.f-sign-in-form form div button { position:absolute; right:0; top:0; height:100%; padding:0 14px; background:none; box-shadow:none; color:#bbb7c6}
.f-sign-in-form { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-sign-in-form :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-sign-in-form { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-sign-in-form small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-sign-in-form strong { letter-spacing:-.045em; font-weight:520}
.f-sign-in-form b { font-weight:550}
.f-sign-in-form input { accent-color:var(--acc)}
.f-sign-in-form :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-sign-in-form :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-sign-in-form :is(input,textarea)::placeholder { color:#898f8c}
.f-sign-in-form :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-sign-in-form button { border-radius:8px; box-shadow:none}
.f-sign-in-form button:hover { filter:brightness(1.16)}
.f-sign-in-form input[type=checkbox] { accent-color:var(--acc)}
.f-sign-in-form section svg { color:var(--acc)}
.f-sign-in-form>section>small { font:10.5px var(--mono)}
.f-sign-in-form>svg { color:var(--acc); box-shadow:none; background:#211d11; border:1px solid #d8b95c40}
.f-sign-in-form strong { font-size:23px}
.f-sign-in-form form>button:last-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-sign-in-form form input { font-size:13px}
.f-sign-in-form form div button[type=button] { background:none; color:var(--t4); border:none}
 @media(prefers-reduced-motion:reduce) { .f-sign-in-form,.f-sign-in-form * { animation:none!important; transition:none!important}
}

`}</style>
      <Fingerprint />
      <strong>Welcome back</strong>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin?.(new FormData(e.target));
        }}
      >
        <input
          aria-label="Email"
          autoComplete="username"
          name="email"
          type="email"
          placeholder="Email"
          required
        />
        <div>
          <input
            name="password"
            aria-label="Password"
            autoComplete="current-password"
            type={visible ? "text" : "password"}
            placeholder="Password"
            required
          />
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => toggle(!visible)}
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        <button>
          Sign in <ArrowRight size={15} />
        </button>
      </form>
    </div>
  );
}
