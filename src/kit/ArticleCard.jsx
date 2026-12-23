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
const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
  </BridleIcon>
);

export default function ArticleCard({
  src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=540&q=85",
  category = "TRAVEL",
  title = "Along the coast",
  href = "#components",
} = {}) {
  return (
    <div className="f-article-card">
      <style>{`
.f-article-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-article-card * { box-sizing:border-box}
 .f-article-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-article-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-article-card button:active { scale:.96}
 .f-article-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-article-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-article-card button:disabled { opacity:.48; cursor:default}
.f-article-card { --acc:#ff995b}
.f-article-card { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-article-card small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-article-card strong { letter-spacing:-.045em; font-weight:520}
.f-article-card b { font-weight:550}
.f-article-card input { accent-color:var(--acc)}
.f-article-card { width:min(304px,92%); display:flex; flex-direction:column; align-items:stretch; gap:14px; overflow:hidden}
.f-article-card section { display:flex; justify-content:space-between; gap:9px; align-items:center}
.f-article-card a { color:var(--tx); text-decoration:none}
.f-article-card a:hover { color:var(--acc)}
.f-article-card strong { font-size:24px}
.f-article-card img { object-fit:cover; width:100%; border-radius:7px}
.f-article-card { padding:0 0 18px; gap:11px}
.f-article-card img { border-radius:0; height:128px}
.f-article-card small,.f-article-card a { padding:0 17px}
.f-article-card small { color:var(--acc); letter-spacing:.12em}
.f-article-card a { font-size:20px; display:flex; justify-content:space-between}
 @media(prefers-reduced-motion:reduce) { .f-article-card,.f-article-card * { animation:none!important; transition:none!important}
}

`}</style>
      <img height="94" alt="" src={src} />
      <small>{category}</small>
      <a href={href}>
        {title}
        <ArrowUpRight size={20} />
      </a>
    </div>
  );
}
