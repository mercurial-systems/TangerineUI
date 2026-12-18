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

function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

export default function AgentQueue({
  jobs = ["Index sources", "Extract highlights", "Prepare digest"],
  onNext,
} = {}) {
  const [v, set] = useState(jobs);
  return (
    <div className="f-agent-queue">
      <style>{`
.f-agent-queue { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-queue * { box-sizing:border-box}
 .f-agent-queue :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-queue button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-queue button:active { scale:.96}

.f-agent-queue { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-agent-queue * { min-width:0}

.f-agent-queue button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-agent-queue button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-agent-queue :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-agent-queue :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-agent-queue input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-agent-queue .vr,.f-agent-queue .vc,.f-agent-queue .seg,.f-agent-queue .periods { display:flex; align-items:center; gap:9px}

.f-agent-queue .vr { justify-content:space-between}

.f-agent-queue .vc { flex:1}

.f-agent-queue .vb { display:grid; gap:5px}

.f-agent-queue .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-agent-queue small,.f-agent-queue .axis,.f-agent-queue .vlabel,.f-agent-queue dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-agent-queue .vlabel,.f-agent-queue dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-agent-queue b { font-weight:560; letter-spacing:-.02em}

.f-agent-queue .mono,.f-agent-queue dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-agent-queue .vline { height:1px; background:var(--ln)}

.f-agent-queue button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-agent-queue .vmain:hover { filter:brightness(1.1)}

.f-agent-queue .seg,.f-agent-queue .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-agent-queue .seg button,.f-agent-queue .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-agent-queue .seg button:is([aria-selected=true],:hover),.f-agent-queue .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-agent-queue .up,.f-agent-queue .acc { color:var(--acc)}

.f-agent-queue .down { color:var(--dn)}

.f-agent-queue .spark { width:100%; overflow:visible; display:block}

.f-agent-queue .spark polygon { fill:currentColor; opacity:.09}

.f-agent-queue .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-agent-queue .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-agent-queue .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-agent-queue .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-agent-queue .dot.off { background:var(--td)}

.f-agent-queue .dot.pulse { animation:agent-queue-motion 2.1s infinite}

.f-agent-queue .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-agent-queue .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-agent-queue .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-agent-queue .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-agent-queue .vt { width:100%; display:block}

@keyframes agent-queue-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-agent-queue .identicon rect:not(:first-child) { fill:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-agent-queue,.f-agent-queue * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <LiveDot
          on={v.length > 0}
          label={v.length ? "Run queue" : "Queue empty"}
        />
        <small>{v.length} LEFT</small>
      </div>
      {v.map((x, j) => (
        <div className="vr" key={j}>
          <div className="vc">
            <Identicon size={24} address={x || "task"} />
            {x}
          </div>
          <small>0{j + 1}</small>
        </div>
      ))}
      <button
        className="vmain"
        onClick={() => {
          if (v.length) onNext?.(v[0]);
          set(v.length ? v.slice(1) : jobs);
        }}
      >
        {v.length ? "Take next job" : "Reset"}
      </button>
    </div>
  );
}
