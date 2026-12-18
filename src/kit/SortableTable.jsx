"use client";
import React, { useState } from "react";

export default function SortableTable({
  rows = [
    ["Coffee", 25],
    ["Tea", 41],
    ["Juice", 18],
  ],
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-sortable-table">
      <style>{`
.f-sortable-table { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-sortable-table * { box-sizing:border-box}
 .f-sortable-table :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-sortable-table button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-sortable-table button:active { scale:.96}
 .f-sortable-table { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-sortable-table :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-sortable-table button:disabled { opacity:.48; cursor:default}
.f-sortable-table { --acc:#ff793e}
.f-sortable-table { color-scheme:dark; color:#f4f4f6; background:#0c0d0e; border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:13px; padding:18px; width:270px}
.f-sortable-table table { width:100%; text-align:left}
.f-sortable-table td { padding:7px; border-top:1px solid #eee}
.f-sortable-table { letter-spacing:-.018em; font-size:13px}
.f-sortable-table input,.f-sortable-table select,.f-sortable-table textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-sortable-table :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-sortable-table button:disabled { opacity:.55; cursor:default}
.f-sortable-table table { border-collapse:collapse}
.f-sortable-table td { border-top:1px solid #ffffff12; padding:13px 5px}
.f-sortable-table th { padding:0 5px 12px; color:#aaa; font-weight:500}
.f-sortable-table td:last-child,.f-sortable-table th:last-child { text-align:right; font-variant-numeric:tabular-nums}
.f-sortable-table td:first-child:before { content:""; background:#c2a6ff; display:inline-block; width:7px; height:7px; border-radius:50%; margin-right:8px}
.f-sortable-table tr:nth-child(2) td:before { background:#7cd9bd}
.f-sortable-table tr:nth-child(3) td:before { background:#ff996c}
.f-sortable-table { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-sortable-table :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-sortable-table { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-sortable-table small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-sortable-table strong { letter-spacing:-.045em; font-weight:520}
.f-sortable-table b { font-weight:550}
.f-sortable-table input { accent-color:var(--acc)}
.f-sortable-table>section:first-of-type b,.f-sortable-table>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-sortable-table>section strong { font-size:29px}
.f-sortable-table>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-sortable-table>svg { overflow:visible}
.f-sortable-table table { border-collapse:collapse}
.f-sortable-table table td { border-color:var(--ln); font:12px var(--mono)}
.f-sortable-table td:last-child { text-align:right}
.f-sortable-table td:first-child:before { display:none}
.f-sortable-table th { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-sortable-table td em { display:inline-block; height:6px; margin-right:10px; background:var(--heat)}
 @media(prefers-reduced-motion:reduce) { .f-sortable-table,.f-sortable-table * { animation:none!important; transition:none!important}
}

`}</style>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>
              <button onClick={() => set(!v)}>Units {v ? "↑" : "↓"}</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {[...rows]
            .sort((a, b) => (a[1] - b[1]) * (v ? 1 : -1))
            .map(([k, x]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>
                  <em
                    style={{
                      width: (58 * x) / Math.max(1, ...rows.map((r) => r[1])),
                    }}
                  />
                  {x}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
