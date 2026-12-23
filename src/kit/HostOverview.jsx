"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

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
const Server = (props) => (
  <BridleIcon {...props}>
    <path d="M6 3.5h12a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2ZM6 13.5h12a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2ZM12 7h4.5M12 17h4.5M6.7 7a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0ZM6.7 17a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z" />
  </BridleIcon>
);
function Gauge({ pct, label, sub, warn = 80, bad = 90 }) {
  const p = pct == null ? 0 : Math.min(100, Math.max(0, pct));
  const color =
    pct == null
      ? "var(--fg-3)"
      : p >= bad
        ? "var(--nogo)"
        : p >= warn
          ? "var(--caution)"
          : "var(--ice)";
  const a = Math.PI * (1 - p / 100);
  const x = 32 + 26 * Math.cos(a),
    y = 34 - 26 * Math.sin(a);
  return (
    <div className="gauge">
      <svg viewBox="0 0 64 40">
        <path
          d="M6,34 A26,26 0 0 1 58,34"
          fill="none"
          stroke="var(--ink-4)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {p > 0 && (
          <path
            d={`M6,34 A26,26 0 0 1 ${x.toFixed(2)},${y.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
      </svg>
      <div className="readout">
        <div className="v" style={{ color }}>
          {pct == null ? "—" : `${pct.toFixed(pct >= 10 ? 0 : 1)}%`}
        </div>
        <div className="l">{label}</div>
        {sub != null && <div className="s">{sub}</div>}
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

function Spark({ values, color = "var(--ice)", h = 32, fill = true, step }) {
  const vs = values.filter((v) => Number.isFinite(v));
  if (vs.length < 2) return <svg className="spark" style={{ height: h }} />;
  const w = 240;
  const min = Math.min(...vs),
    max = Math.max(...vs);
  const span = max - min || 1;
  const pts = vs.map((v, i) => [
    (i / (vs.length - 1)) * w,
    h - 2 - ((v - min) / span) * (h - 5),
  ]);
  const d = linePath(pts, step);
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg
      className="spark"
      style={{ height: h }}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
    >
      {fill && (
        <path d={`${d} L${w},${h} L0,${h} Z`} fill={color} fillOpacity={0.07} />
      )}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
      <circle
        cx={lx}
        cy={ly}
        r="2"
        fill={color}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
function linePath(pts, step) {
  if (!step)
    return pts
      .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");
  return pts
    .map(([x, y], i) =>
      i
        ? `H${x.toFixed(1)} V${y.toFixed(1)}`
        : `M${x.toFixed(1)},${y.toFixed(1)}`,
    )
    .join(" ");
}

export default function HostOverview({
  loads = [
    [33, 84, 57],
    [72, 42, 94],
  ],
  data = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  const [i, pick] = useState(0);
  const values =
    i === 0
      ? data
      : data.map((n, j) =>
          Math.round(n * (1 + 0.31 * Math.sin((i + 1) * j * 0.28))),
        );
  return (
    <div className="f-host-overview">
      <style>{`
.f-host-overview { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-host-overview * { box-sizing:border-box}
 .f-host-overview :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-host-overview button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-host-overview button:active { scale:.96}

.f-host-overview { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-host-overview * { min-width:0}

.f-host-overview button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-host-overview button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-host-overview :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-host-overview :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-host-overview input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-host-overview .vr,.f-host-overview .vc,.f-host-overview .seg,.f-host-overview .periods { display:flex; align-items:center; gap:9px}

.f-host-overview .vr { justify-content:space-between}

.f-host-overview .vc { flex:1}

.f-host-overview .vb { display:grid; gap:5px}

.f-host-overview .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-host-overview small,.f-host-overview .axis,.f-host-overview .vlabel,.f-host-overview dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-host-overview .vlabel,.f-host-overview dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-host-overview b { font-weight:560; letter-spacing:-.02em}

.f-host-overview .mono,.f-host-overview dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-host-overview .vline { height:1px; background:var(--ln)}

.f-host-overview button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-host-overview .vmain:hover { filter:brightness(1.1)}

.f-host-overview .seg,.f-host-overview .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-host-overview .seg button,.f-host-overview .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-host-overview .seg button:is([aria-selected=true],:hover),.f-host-overview .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-host-overview .up,.f-host-overview .acc { color:var(--acc)}

.f-host-overview .down { color:var(--dn)}

.f-host-overview .spark { width:100%; overflow:visible; display:block}

.f-host-overview .spark polygon { fill:currentColor; opacity:.09}

.f-host-overview .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-host-overview .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-host-overview .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-host-overview .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-host-overview .dot.off { background:var(--td)}

.f-host-overview .dot.pulse { animation:host-overview-motion 2.1s infinite}

.f-host-overview .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-host-overview .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-host-overview .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-host-overview .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-host-overview .vt { width:100%; display:block}

@keyframes host-overview-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-host-overview { width:min(92%,490px); padding:20px; gap:14px}
.f-host-overview .gauge { text-align:center; position:relative; flex:1}
.f-host-overview .gauge svg { display:block; width:100%}
.f-host-overview .readout { margin-top:-34%; padding-bottom:5px}
.f-host-overview .readout .v { font:500 clamp(14px,1.6vw,21px) var(--font-mono)}
.f-host-overview .readout .l { font:11px var(--font-mono); color:var(--td); margin-top:6px}
 @media(prefers-reduced-motion:reduce) { .f-host-overview,.f-host-overview * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <Server size={15} />
          Hosts
        </div>
        <Tabs
          items={[
            [0, "Primary"],
            [1, "Replica"],
          ]}
          value={i}
          onChange={pick}
        />
      </div>
      <div className="vr">
        {["CPU", "Memory", "Disk"].map((label, j) => (
          <Gauge key={label} label={label} pct={loads[i][j]} />
        ))}
      </div>
      <div className="vline" />
      <div className="vr">
        <small>NETWORK IN</small>
        <b>{values.at(-1)} MB/s</b>
      </div>
      <Spark values={values} h={56} />
    </div>
  );
}
