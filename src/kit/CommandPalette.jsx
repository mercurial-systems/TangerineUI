"use client";
import React, { useState, useRef } from "react";
import { Command } from "lucide-react";
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Kbd({ className, ...rest }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] border border-ln2 bg-p2 px-1 font-mono text-[10.5px] leading-none text-tm",
        className,
      )}
      {...rest}
    />
  );
}

export default function CommandPalette({
  commands = ["Create document", "New window", "Open settings"],
  onSelect,
} = {}) {
  const [v, set] = useState("");
  const ref = useRef();
  const hits = commands.filter((x) =>
    x.toLowerCase().includes(v.toLowerCase()),
  );
  function choose(x) {
    ref.current.close();
    set("");
    onSelect?.(x);
  }
  return (
    <div className="f-command-palette">
      <style>{`
.f-command-palette { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-command-palette * { box-sizing:border-box}
 .f-command-palette :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-command-palette button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-command-palette button:active { scale:.96}
 .f-command-palette { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-command-palette :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-command-palette button:disabled { opacity:.48; cursor:default}
.f-command-palette { --acc:#bdd4ff}
.f-command-palette button { background:#17181b; color:white; border-radius:12px; padding:12px 20px; display:flex; align-items:center; gap:9px; box-shadow:0 3px 6px #0002}
.f-command-palette input,.f-command-palette select,.f-command-palette textarea { width:100%; border:1px solid #ddd; border-radius:9px; background:white; padding:10px; accent-color:#255aff}
.f-command-palette label { display:grid; gap:8px; width:100%}
.f-command-palette dialog { width:min(340px,88vw); padding:14px; border-radius:16px; border:1px solid #ddd}
.f-command-palette dialog button { width:100%; background:white; color:black; box-shadow:none}
.f-command-palette dialog button:hover { background:#eee}
.f-command-palette>button { width:min(270px,90vw); justify-content:start; color:#c4c4c9; border:1px solid #ffffff20; background:#242427}
.f-command-palette kbd { font:11px monospace; padding:3px 7px; margin-left:auto; border-radius:5px; background:#151518; border:1px solid #fff2}
.f-command-palette dialog { color-scheme:dark; background:#0d0e0f; color:white; border:1px solid #fff2; box-shadow:0 20px 70px #0008}
.f-command-palette dialog button { background:none; color:#eee}
.f-command-palette dialog input { background:#111; border:1px solid #fff2; color:white}
.f-command-palette dialog button:hover { background:#333}
.f-command-palette dialog::backdrop { background:#0008; backdrop-filter:blur(4px)}
.f-command-palette { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-command-palette :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-command-palette>button,.f-command-palette section,.f-command-palette dialog { background:#090a0a; color:var(--tx); box-shadow:none; border:1px solid var(--ln2); border-radius:10px}
.f-command-palette button:hover { color:var(--acc)}
.f-command-palette kbd { font:12px var(--mono); color:var(--ice); border-color:var(--ln2)}
.f-command-palette dialog input { background:#111; color:white; border-bottom:1px solid var(--ln2)}
 @media(prefers-reduced-motion:reduce) { .f-command-palette,.f-command-palette * { animation:none!important; transition:none!important}
}

`}</style>
      <button onClick={() => ref.current.showModal()}>
        <Command size={16} />
        Run command <Kbd>↵</Kbd>
      </button>
      <dialog ref={ref}>
        <input
          aria-label="Search commands"
          placeholder="Search commands"
          value={v}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && hits.length) choose(hits[0]);
          }}
        />
        {hits.map((x) => (
          <button key={x} onClick={() => choose(x)}>
            {x}
          </button>
        ))}
        <button onClick={() => ref.current.close()}>Close</button>
      </dialog>
    </div>
  );
}
