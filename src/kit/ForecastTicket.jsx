"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function Gauge({ value, size = 64 }) {
  const r = 26,
    len = Math.PI * r,
    v = Math.max(0, Math.min(1, value));
  const tone = "var(--foreground)";
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 64 40" aria-hidden>
      <path
        d="M6 34a26 26 0 0 1 52 0"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M6 34a26 26 0 0 1 52 0"
        fill="none"
        stroke={tone}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - v)}
        style={{ transition: "stroke-dashoffset .4s" }}
      />
    </svg>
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

export default function ForecastTicket({
  question = "Will the next release land this week?",
  yes = 68,
  onVote,
} = {}) {
  const [i, pick] = useState(0);
  const [vote, set] = useState(null);
  return (
    <div className="f-forecast-ticket">
      <style>{`
.f-forecast-ticket { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-forecast-ticket * { box-sizing:border-box}
 .f-forecast-ticket :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-forecast-ticket button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-forecast-ticket button:active { scale:.96}

.f-forecast-ticket { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-forecast-ticket * { min-width:0}

.f-forecast-ticket button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-forecast-ticket button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-forecast-ticket :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-forecast-ticket :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-forecast-ticket input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-forecast-ticket .vr,.f-forecast-ticket .vc,.f-forecast-ticket .seg,.f-forecast-ticket .periods { display:flex; align-items:center; gap:9px}

.f-forecast-ticket .vr { justify-content:space-between}

.f-forecast-ticket .vc { flex:1}

.f-forecast-ticket .vb { display:grid; gap:5px}

.f-forecast-ticket .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-forecast-ticket small,.f-forecast-ticket .axis,.f-forecast-ticket .vlabel,.f-forecast-ticket dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-forecast-ticket .vlabel,.f-forecast-ticket dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-forecast-ticket b { font-weight:560; letter-spacing:-.02em}

.f-forecast-ticket .mono,.f-forecast-ticket dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-forecast-ticket .vline { height:1px; background:var(--ln)}

.f-forecast-ticket button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-forecast-ticket .vmain:hover { filter:brightness(1.1)}

.f-forecast-ticket .seg,.f-forecast-ticket .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-forecast-ticket .seg button,.f-forecast-ticket .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-forecast-ticket .seg button:is([aria-selected=true],:hover),.f-forecast-ticket .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-forecast-ticket .up,.f-forecast-ticket .acc { color:var(--acc)}

.f-forecast-ticket .down { color:var(--dn)}

.f-forecast-ticket .spark { width:100%; overflow:visible; display:block}

.f-forecast-ticket .spark polygon { fill:currentColor; opacity:.09}

.f-forecast-ticket .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-forecast-ticket .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-forecast-ticket .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-forecast-ticket .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-forecast-ticket .dot.off { background:var(--td)}

.f-forecast-ticket .dot.pulse { animation:forecast-ticket-motion 2.1s infinite}

.f-forecast-ticket .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-forecast-ticket .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-forecast-ticket .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-forecast-ticket .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-forecast-ticket .vt { width:100%; display:block}

@keyframes forecast-ticket-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-forecast-ticket { width:min(92%,490px); padding:20px; gap:14px}
.f-forecast-ticket { --foreground:#ffc674; --acc:#ffc674}
 @media(prefers-reduced-motion:reduce) { .f-forecast-ticket,.f-forecast-ticket * { animation:none!important; transition:none!important}
}

`}</style>
      <b>{question}</b>
      <div className="vr">
        <div className="vb">
          <small>PROBABILITY</small>
          <span className="vnum">{i ? 100 - yes : yes}%</span>
        </div>
        <Gauge size={110} value={(i ? 100 - yes : yes) / 100} />
      </div>
      <Tabs
        items={[
          [0, "Yes"],
          [1, "No"],
        ]}
        value={i}
        onChange={pick}
      />
      <button
        className="vmain"
        onClick={() => {
          set(i);
          onVote?.(!i);
        }}
        disabled={vote === i}
      >
        {vote === i
          ? "Prediction saved"
          : vote === null
            ? "Save prediction"
            : "Update prediction"}
      </button>
    </div>
  );
}
