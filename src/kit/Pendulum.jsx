"use client";
import React from "react";

export default function Pendulum({ color = "#e3c58f" } = {}) {
  return (
    <div className="f-pendulum">
      <style>{`
.f-pendulum { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-pendulum * { box-sizing:border-box}
 .f-pendulum :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-pendulum button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-pendulum button:active { scale:.96}
 .f-pendulum { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-pendulum :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-pendulum button:disabled { opacity:.48; cursor:default}
.f-pendulum { --acc:#2fe6a7}
.f-pendulum { height:200px; gap:5px; }
.f-pendulum i { position:absolute; animation:pendulum-motion 2.6s ease-in-out infinite alternate; animation-delay:calc(var(--i)*-.18s); position:relative; border-radius:50%; width:21px; height:21px; background:currentColor; transform-origin:50% -65px; rotate:-30deg}
@keyframes pendulum-motion { to { rotate:30deg}
}
.f-pendulum { gap:0; padding-top:77px}
.f-pendulum i { width:29px; height:29px; background:radial-gradient(circle at 35% 20%,#fff,currentColor 28%,#24364c 60%,#91abbc); box-shadow:inset 0 -2px 3px #91d0eb; color:white; animation:none; rotate:0deg; transform-origin:50% -98px}
.f-pendulum i:before { content:""; position:absolute; bottom:100%; left:50%; height:98px; width:1px; background:#a0bbd677}
.f-pendulum i:first-of-type { animation:pendulum-motion-swing 1.8s ease-in-out infinite}
.f-pendulum i:last-of-type { animation:pendulum-motion-swing 1.8s ease-in-out -.9s infinite; scale:-1 1}
@keyframes pendulum-motion-swing { 0%,50%,100% { rotate:0deg}
25% { rotate:35deg}
}
.f-pendulum i { background:#ffffff40}
.f-pendulum i:after { background:radial-gradient(circle at 30% 25%,#fdf7d7,#d2af64 30%,#554323 68%,#191409); box-shadow:none}
 @media(prefers-reduced-motion:reduce) { .f-pendulum,.f-pendulum * { animation:none!important; transition:none!important}
}

`}</style>
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} style={{ "--i": i, color }} />
      ))}
    </div>
  );
}
