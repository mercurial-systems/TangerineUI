"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

export default function AgentHandoff({
  names = ["Iris", "Alto", "Juno"],
  roles = ["Research", "Review", "Planning"],
  onChange,
} = {}) {
  const [i, pick] = useState(0);
  const [done, set] = useState(-1);
  return (
    <div className="f-agent-handoff">
      <style>{`
.f-agent-handoff { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-handoff * { box-sizing:border-box}
 .f-agent-handoff :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-handoff button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-handoff button:active { scale:.96}

.f-agent-handoff { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-agent-handoff * { min-width:0}

.f-agent-handoff button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-agent-handoff button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-agent-handoff :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-agent-handoff :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-agent-handoff input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-agent-handoff .vr,.f-agent-handoff .vc,.f-agent-handoff .seg,.f-agent-handoff .periods { display:flex; align-items:center; gap:9px}

.f-agent-handoff .vr { justify-content:space-between}

.f-agent-handoff .vc { flex:1}

.f-agent-handoff .vb { display:grid; gap:5px}

.f-agent-handoff .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-agent-handoff small,.f-agent-handoff .axis,.f-agent-handoff .vlabel,.f-agent-handoff dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-agent-handoff .vlabel,.f-agent-handoff dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-agent-handoff b { font-weight:560; letter-spacing:-.02em}

.f-agent-handoff .mono,.f-agent-handoff dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-agent-handoff .vline { height:1px; background:var(--ln)}

.f-agent-handoff button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-agent-handoff .vmain:hover { filter:brightness(1.1)}

.f-agent-handoff .seg,.f-agent-handoff .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-agent-handoff .seg button,.f-agent-handoff .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-agent-handoff .seg button:is([aria-selected=true],:hover),.f-agent-handoff .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-agent-handoff .up,.f-agent-handoff .acc { color:var(--acc)}

.f-agent-handoff .down { color:var(--dn)}

.f-agent-handoff .spark { width:100%; overflow:visible; display:block}

.f-agent-handoff .spark polygon { fill:currentColor; opacity:.09}

.f-agent-handoff .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-agent-handoff .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-agent-handoff .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-agent-handoff .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-agent-handoff .dot.off { background:var(--td)}

.f-agent-handoff .dot.pulse { animation:agent-handoff-motion 2.1s infinite}

.f-agent-handoff .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-agent-handoff .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-agent-handoff .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-agent-handoff .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-agent-handoff .vt { width:100%; display:block}

@keyframes agent-handoff-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-agent-handoff .identicon rect:not(:first-child) { fill:var(--acc)}
.f-agent-handoff button[aria-pressed=true] { border-color:var(--acc); background:var(--acc-soft)}
 @media(prefers-reduced-motion:reduce) { .f-agent-handoff,.f-agent-handoff * { animation:none!important; transition:none!important}
}

`}</style>
      <small>ASSIGN NEXT STEP</small>
      <div className="vr">
        {names.map((x, j) => (
          <button
            style={{ flex: 1, display: "grid", justifyItems: "center" }}
            key={x}
            aria-pressed={i === j}
            onClick={() => pick(j)}
          >
            <Identicon address={x} size={34} />
            {x}
          </button>
        ))}
      </div>
      <button
        className="vmain"
        disabled={done === i}
        onClick={() => {
          set(i);
          onChange?.(names[i]);
        }}
      >
        {done === i ? "Assigned to " + names[i] : "Assign · " + roles[i]}
      </button>
    </div>
  );
}
