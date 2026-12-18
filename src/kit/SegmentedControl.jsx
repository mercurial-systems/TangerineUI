"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Seg({ value, onChange, opts, mono, className }) {
  return (
    <div className={cn("seg", mono && "mono", className)} role="tablist">
      {opts.map((o) => {
        const [v, l] = Array.isArray(o) ? o : [o, o];
        return (
          <button
            key={String(v)}
            type="button"
            role="tab"
            aria-selected={value === v}
            data-on={value === v}
            onClick={() => onChange(v)}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export default function SegmentedControl({
  items = ["Day", "Week", "Month"],
  onChange,
} = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-segmented-control">
      <style>{`
.f-segmented-control { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-segmented-control * { box-sizing:border-box}
 .f-segmented-control :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-segmented-control button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-segmented-control button:active { scale:.96}

.f-segmented-control { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-segmented-control * { min-width:0}

.f-segmented-control button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-segmented-control button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-segmented-control :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-segmented-control :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-segmented-control input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-segmented-control .vr,.f-segmented-control .vc,.f-segmented-control .seg,.f-segmented-control .periods { display:flex; align-items:center; gap:9px}

.f-segmented-control .vr { justify-content:space-between}

.f-segmented-control .vc { flex:1}

.f-segmented-control .vb { display:grid; gap:5px}

.f-segmented-control .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-segmented-control small,.f-segmented-control .axis,.f-segmented-control .vlabel,.f-segmented-control dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-segmented-control .vlabel,.f-segmented-control dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-segmented-control b { font-weight:560; letter-spacing:-.02em}

.f-segmented-control .mono,.f-segmented-control dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-segmented-control .vline { height:1px; background:var(--ln)}

.f-segmented-control button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-segmented-control .vmain:hover { filter:brightness(1.1)}

.f-segmented-control .seg,.f-segmented-control .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-segmented-control .seg button,.f-segmented-control .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-segmented-control .seg button:is([aria-selected=true],:hover),.f-segmented-control .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-segmented-control .up,.f-segmented-control .acc { color:var(--acc)}

.f-segmented-control .down { color:var(--dn)}

.f-segmented-control .spark { width:100%; overflow:visible; display:block}

.f-segmented-control .spark polygon { fill:currentColor; opacity:.09}

.f-segmented-control .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-segmented-control .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-segmented-control .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-segmented-control .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-segmented-control .dot.off { background:var(--td)}

.f-segmented-control .dot.pulse { animation:segmented-control-motion 2.1s infinite}

.f-segmented-control .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-segmented-control .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-segmented-control .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-segmented-control .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-segmented-control .vt { width:100%; display:block}

@keyframes segmented-control-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-segmented-control { padding:3px; width:min(90%,265px); border-radius:10px}
.f-segmented-control .seg button { padding:8px}
 @media(prefers-reduced-motion:reduce) { .f-segmented-control,.f-segmented-control * { animation:none!important; transition:none!important}
}

`}</style>
      <Seg
        opts={items.map((x, i) => [i, x])}
        value={v}
        onChange={(x) => {
          set(x);
          onChange?.(x);
        }}
      />
    </div>
  );
}
