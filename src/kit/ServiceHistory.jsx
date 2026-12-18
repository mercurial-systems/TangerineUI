"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function UptimeBars({ days }) {
  if (!days?.length)
    return <div className="dim2 small">No uptime history.</div>;
  const avg = days.reduce((a, d) => a + d.up, 0) / days.length;
  return (
    <div>
      <div
        role="img"
        aria-label={`Uptime, last ${days.length} days: ${(avg * 100).toFixed(2)} % average`}
        style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 40 }}
      >
        {days.map((d) => (
          <div
            key={d.day}
            title={`${new Date(d.day).toLocaleDateString()}: ${(d.up * 100).toFixed(2)} %`}
            style={{
              flex: 1,
              minWidth: 2,
              height: `${Math.max(12, d.up * 100)}%`,
              borderRadius: 2,
              background: d.up >= 0.99 ? "var(--acc)" : "var(--red)",
              opacity: d.up >= 0.99 ? 0.85 : 0.5 + d.up / 2,
            }}
          />
        ))}
      </div>
      <div className="axis">
        <span>{days.length} days</span>
        <span className="mono">{(avg * 100).toFixed(2)} % average</span>
      </div>
    </div>
  );
}

function Tabs({ items, value, onChange }) {
  return (
    <div className="seg" role="tablist">
      {items.map(([k, l]) => (
        <button
          key={k}
          role="tab"
          aria-selected={value === k}
          className={value === k ? "on" : ""}
          onClick={() => onChange(k)}
        >
          {l}
        </button>
      ))}
    </div>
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

export default function ServiceHistory({ incidents = [6, 18, 45] } = {}) {
  const [i, pick] = useState(0);
  const days = Array.from({ length: i ? 60 : 30 }, (_, n) => ({
    day: new Date(Date.now() - (i ? 59 - n : 29 - n) * 86400000).toISOString(),
    up: incidents.includes(n) ? 0.76 : 1,
  }));
  return (
    <div className="f-service-history">
      <style>{`
.f-service-history { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-service-history * { box-sizing:border-box}
 .f-service-history :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-service-history button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-service-history button:active { scale:.96}

.f-service-history { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-service-history * { min-width:0}

.f-service-history button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-service-history button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-service-history :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-service-history :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-service-history input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-service-history .vr,.f-service-history .vc,.f-service-history .seg,.f-service-history .periods { display:flex; align-items:center; gap:9px}

.f-service-history .vr { justify-content:space-between}

.f-service-history .vc { flex:1}

.f-service-history .vb { display:grid; gap:5px}

.f-service-history .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-service-history small,.f-service-history .axis,.f-service-history .vlabel,.f-service-history dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-service-history .vlabel,.f-service-history dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-service-history b { font-weight:560; letter-spacing:-.02em}

.f-service-history .mono,.f-service-history dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-service-history .vline { height:1px; background:var(--ln)}

.f-service-history button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-service-history .vmain:hover { filter:brightness(1.1)}

.f-service-history .seg,.f-service-history .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-service-history .seg button,.f-service-history .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-service-history .seg button:is([aria-selected=true],:hover),.f-service-history .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-service-history .up,.f-service-history .acc { color:var(--acc)}

.f-service-history .down { color:var(--dn)}

.f-service-history .spark { width:100%; overflow:visible; display:block}

.f-service-history .spark polygon { fill:currentColor; opacity:.09}

.f-service-history .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-service-history .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-service-history .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-service-history .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-service-history .dot.off { background:var(--td)}

.f-service-history .dot.pulse { animation:service-history-motion 2.1s infinite}

.f-service-history .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-service-history .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-service-history .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-service-history .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-service-history .vt { width:100%; display:block}

@keyframes service-history-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

 @media(prefers-reduced-motion:reduce) { .f-service-history,.f-service-history * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <LiveDot label="Operational" />
        <Tabs
          items={[
            [0, "30D"],
            [1, "60D"],
          ]}
          value={i}
          onChange={pick}
        />
      </div>
      <UptimeBars days={days} />
    </div>
  );
}
