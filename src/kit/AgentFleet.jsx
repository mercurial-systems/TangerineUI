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
function Switch({ on, onChange, label, ariaLabel, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={ariaLabel}
      aria-checked={on}
      disabled={disabled}
      onClick={() => onChange(!on)}
      className="flex items-center gap-2 text-[12.5px] text-tm"
    >
      <span
        className={cn(
          "relative h-[20px] w-[34px] rounded-full border transition-colors",
          on ? "border-blade bg-blade" : "border-ln3 bg-p0",
        )}
      >
        <span
          className={cn(
            "absolute top-[3px] h-[12px] w-[12px] rounded-[4px] transition-[left]",
            on ? "left-[17px] bg-black" : "left-[3px] bg-td",
          )}
        />
      </span>
      {label}
    </button>
  );
}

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

export default function AgentFleet({
  names = ["Iris", "Alto", "Juno"],
  roles = ["Research", "Review", "Planning"],
  onChange,
} = {}) {
  const [v, set] = useState(names.map((_, j) => j !== 2));
  return (
    <div className="f-agent-fleet">
      <style>{`
.f-agent-fleet { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-agent-fleet * { box-sizing:border-box}
 .f-agent-fleet :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-agent-fleet button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-agent-fleet button:active { scale:.96}

.f-agent-fleet { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-agent-fleet * { min-width:0}

.f-agent-fleet button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-agent-fleet button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-agent-fleet :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-agent-fleet :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-agent-fleet input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-agent-fleet .vr,.f-agent-fleet .vc,.f-agent-fleet .seg,.f-agent-fleet .periods { display:flex; align-items:center; gap:9px}

.f-agent-fleet .vr { justify-content:space-between}

.f-agent-fleet .vc { flex:1}

.f-agent-fleet .vb { display:grid; gap:5px}

.f-agent-fleet .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-agent-fleet small,.f-agent-fleet .axis,.f-agent-fleet .vlabel,.f-agent-fleet dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-agent-fleet .vlabel,.f-agent-fleet dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-agent-fleet b { font-weight:560; letter-spacing:-.02em}

.f-agent-fleet .mono,.f-agent-fleet dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-agent-fleet .vline { height:1px; background:var(--ln)}

.f-agent-fleet button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-agent-fleet .vmain:hover { filter:brightness(1.1)}

.f-agent-fleet .seg,.f-agent-fleet .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-agent-fleet .seg button,.f-agent-fleet .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-agent-fleet .seg button:is([aria-selected=true],:hover),.f-agent-fleet .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-agent-fleet .up,.f-agent-fleet .acc { color:var(--acc)}

.f-agent-fleet .down { color:var(--dn)}

.f-agent-fleet .spark { width:100%; overflow:visible; display:block}

.f-agent-fleet .spark polygon { fill:currentColor; opacity:.09}

.f-agent-fleet .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-agent-fleet .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-agent-fleet .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-agent-fleet .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-agent-fleet .dot.off { background:var(--td)}

.f-agent-fleet .dot.pulse { animation:agent-fleet-motion 2.1s infinite}

.f-agent-fleet .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-agent-fleet .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-agent-fleet .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-agent-fleet .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-agent-fleet .vt { width:100%; display:block}

@keyframes agent-fleet-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-agent-fleet { width:min(92%,490px); padding:20px; gap:14px}
.f-agent-fleet .identicon rect:not(:first-child) { fill:var(--acc)}
.f-agent-fleet button[role=switch] { padding:0; background:none; border:none; gap:10px}
.f-agent-fleet button[role=switch]>span { width:34px; height:20px; background:#303436; position:relative; border-radius:30px}
.f-agent-fleet button[role=switch]>span span { position:absolute; top:4px; left:4px; width:12px; height:12px; background:#eee; border-radius:4px; transition:left .2s}
.f-agent-fleet button[aria-checked=true]>span { background:var(--acc)}
.f-agent-fleet button[aria-checked=true]>span span { background:#080808; left:18px}
 @media(prefers-reduced-motion:reduce) { .f-agent-fleet,.f-agent-fleet * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>Agent fleet</b>
        <small>
          {v.filter(Boolean).length} / {names.length} ONLINE
        </small>
      </div>
      <div className="vline" />
      {names.map((name, j) => (
        <div key={name} className="vr">
          <div className="vc">
            <Identicon address={name} size={36} />
            <div className="vb">
              <b>{name}</b>
              <small>{roles[j]}</small>
            </div>
          </div>
          <Switch
            label={v[j] ? "Active" : "Paused"}
            on={v[j]}
            onChange={(x) => {
              const next = [...v];
              next[j] = x;
              set(next);
              onChange?.(next);
            }}
          />
        </div>
      ))}
    </div>
  );
}
