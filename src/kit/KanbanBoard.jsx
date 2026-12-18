"use client";
import React, { useState } from "react";

export default function KanbanBoard({
  columns = ["To do", "Doing", "Done"],
  initial = [
    { name: "Copy", stage: 0 },
    { name: "Icons", stage: 0 },
    { name: "Review", stage: 1 },
    { name: "Logo", stage: 2 },
  ],
  onChange,
} = {}) {
  const [v, set] = useState(initial);
  function move(name, stage) {
    let next = v.map((t) => (t.name === name ? { ...t, stage } : t));
    set(next);
    onChange?.(next);
  }
  return (
    <div className="f-kanban-board">
      <style>{`
.f-kanban-board { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-kanban-board * { box-sizing:border-box}
 .f-kanban-board :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-kanban-board button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-kanban-board button:active { scale:.96}
 .f-kanban-board { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-kanban-board :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-kanban-board button:disabled { opacity:.48; cursor:default}
.f-kanban-board { --acc:#2fe6a7}
.f-kanban-board { align-items:stretch; width:96%; max-width:470px; gap:5px}
.f-kanban-board section { background:#1d1d21; border-radius:12px; flex:1; min-height:168px; padding:8px; font-size:12px; overflow-wrap:anywhere}
.f-kanban-board button { display:block; background:#303036; padding:9px 6px; margin-top:9px; border-radius:7px; width:100%; box-shadow:0 2px 6px #0001}
 .f-kanban-board { color:white}
.f-kanban-board section { border:1px solid #ffffff12; border-radius:14px; padding:11px 8px; background:#0d0e0f}
.f-kanban-board section b { font-weight:520; display:flex; gap:6px; align-items:center}
.f-kanban-board b:before { content:""; width:7px; height:7px; border-radius:10px; background:#b7a1fe}
.f-kanban-board section:nth-of-type(2) b:before { background:#ffc485}
.f-kanban-board section:last-child b:before { background:#72d8b0}
.f-kanban-board button { padding:12px 4px; background:#25252a; border:1px solid #ffffff0d; cursor:grab}
.f-kanban-board button:hover { transform:translateY(-2px)}
.f-kanban-board { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-kanban-board :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-kanban-board { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-kanban-board small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-kanban-board strong { letter-spacing:-.045em; font-weight:520}
.f-kanban-board b { font-weight:550}
.f-kanban-board input { accent-color:var(--acc)}
.f-kanban-board>section:first-of-type b,.f-kanban-board>small:first-of-type { font:11px/1.4 var(--mono); text-transform:uppercase; letter-spacing:.09em; color:var(--t4)}
.f-kanban-board>section strong { font-size:29px}
.f-kanban-board>section:first-of-type { border-bottom:1px solid var(--ln); padding-bottom:10px}
.f-kanban-board>svg { overflow:visible}
.f-kanban-board { background:none; border:0; gap:6px; padding:0}
.f-kanban-board section { border:1px solid var(--ln2); background:#070707; border-radius:10px; padding:7px}
.f-kanban-board section button { background:#141515; border:1px solid var(--ln); font:12px var(--mono); border-radius:6px}
.f-kanban-board section button:hover { border-color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-kanban-board,.f-kanban-board * { animation:none!important; transition:none!important}
}

`}</style>
      {columns.map((x, i) => (
        <section
          key={i}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => move(e.dataTransfer.getData("text/plain"), i)}
        >
          <b>{x}</b>
          {v
            .filter((t) => t.stage === i)
            .map((t) => (
              <button
                key={t.name}
                draggable
                onDragStart={(e) =>
                  e.dataTransfer.setData("text/plain", t.name)
                }
                onClick={() => move(t.name, (i + 1) % columns.length)}
              >
                {t.name} →
              </button>
            ))}
        </section>
      ))}
    </div>
  );
}
