"use client";
import React from "react";
import { Search } from "lucide-react";
function Kbd({ children }) {
  return (
    <kbd
      style={{
        font: "500 10px var(--font-mono)",
        color: "var(--tm)",
        background: "var(--p2)",
        border: "1px solid var(--ln2)",
        borderBottomWidth: 2,
        borderRadius: 5,
        padding: "1px 6px",
      }}
    >
      {children}
    </kbd>
  );
}

export default function SearchField({
  label = "Search",
  onChange,
  inputProps,
} = {}) {
  return (
    <div className="f-search-field">
      <style>{`
.f-search-field { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-search-field * { box-sizing:border-box}
 .f-search-field :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-search-field button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-search-field button:active { scale:.96}
 .f-search-field { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-search-field :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-search-field button:disabled { opacity:.48; cursor:default}
.f-search-field { --acc:#bdd4ff}
.f-search-field { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-search-field small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-search-field strong { letter-spacing:-.045em; font-weight:520}
.f-search-field b { font-weight:550}
.f-search-field input { accent-color:var(--acc)}
.f-search-field :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-search-field :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-search-field :is(input,textarea)::placeholder { color:#898f8c}
.f-search-field :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-search-field { width:min(300px,92%); display:grid; grid-template-columns:1fr; align-items:center}
.f-search-field label { display:grid; gap:13px; min-width:0}
.f-search-field label span { display:flex; align-items:center; gap:9px; font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-search-field input { width:100%; padding:11px; font-size:14px}
.f-search-field svg { color:var(--acc)}
.f-search-field { display:flex; padding:9px 13px; border-radius:10px}
.f-search-field label { display:flex; gap:5px; align-items:center; flex:1}
.f-search-field label span { font-size:0}
.f-search-field label input[type=search] { background:none; border:none; padding:4px}
.f-search-field:focus-within { border-color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-search-field,.f-search-field * { animation:none!important; transition:none!important}
}

`}</style>
      <label>
        <span>
          <Search size={16} />
          {label}
        </span>
        <input
          type="search"
          placeholder="Find anything…"
          onChange={onChange}
          {...inputProps}
        />
      </label>
      <Kbd>Search</Kbd>
    </div>
  );
}
