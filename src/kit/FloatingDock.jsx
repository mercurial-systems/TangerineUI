"use client";
import React, { useState } from "react";
import { House, Search, Plus, Heart, User } from "lucide-react";

export default function FloatingDock({
  labels = ["Home", "Find", "Create", "Likes", "Account"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-floating-dock">
      <style>{`
.f-floating-dock { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-floating-dock * { box-sizing:border-box}
 .f-floating-dock :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-floating-dock button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-floating-dock button:active { scale:.96}
 .f-floating-dock { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-floating-dock :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-floating-dock button:disabled { opacity:.48; cursor:default}
.f-floating-dock { --acc:#e6c77b}
.f-floating-dock { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-floating-dock { width:auto; padding:9px; border-radius:25px}
.f-floating-dock button { padding:10px; display:grid; border-radius:16px}
.f-floating-dock button:hover { transform:translateY(-10px) scale(1.2); background:#eee}
.f-floating-dock button[aria-pressed=true] { background:#111; color:white}
.f-floating-dock { letter-spacing:-.018em; font-size:13px}
.f-floating-dock input,.f-floating-dock select,.f-floating-dock textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-floating-dock :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-floating-dock button:disabled { opacity:.55; cursor:default}
.f-floating-dock { padding:9px; gap:6px; background:linear-gradient(160deg,#39393e88,#131317aa); backdrop-filter:blur(20px)}
.f-floating-dock button[aria-pressed=true] { background:#f7f6f3; color:#141418}
.f-floating-dock button:hover { background:#44444a}
.f-floating-dock { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-floating-dock :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-floating-dock { background:#060606ed; border:1px solid #ffffff34; border-radius:14px; box-shadow:none}
.f-floating-dock button { border-radius:10px}
.f-floating-dock button[aria-pressed=true] { background:var(--acc); color:#100e08}
.f-floating-dock button:hover { translate:0 -5px}
 @media(prefers-reduced-motion:reduce) { .f-floating-dock,.f-floating-dock * { animation:none!important; transition:none!important}
}

`}</style>
      {[<House />, <Search />, <Plus />, <Heart />, <User />].map((icon, i) => (
        <button
          key={i}
          aria-label={labels[i]}
          aria-pressed={v === i}
          onClick={() => {
            set(i);
            onChange?.(i);
          }}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}
