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
const ArrowLeftRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4.5 8H19M15 4l4 4-4 4M19.5 16H5M9 12l-4 4 4 4" />
  </BridleIcon>
);
function Cell({ k, v, title }) {
  const cell = (
    <div
      tabIndex={title ? 0 : undefined}
      className="bg-card px-3 py-2.5 outline-none focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
    >
      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
        {k}
      </dt>
      <dd
        className={`mt-0.5 truncate font-mono text-xs tabular-nums ${v == null ? "unknown" : "text-foreground"}`}
      >
        {v ?? "—"}
      </dd>
    </div>
  );
  return cell;
}

export default function RouteQuote({
  chains = ["Base", "Ethereum"],
  fees = [0.21, 1.32],
} = {}) {
  const [i, pick] = useState(0);
  const [v, set] = useState("250");
  return (
    <div className="f-route-quote">
      <style>{`
.f-route-quote { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-route-quote * { box-sizing:border-box}
 .f-route-quote :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-route-quote button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-route-quote button:active { scale:.96}

.f-route-quote { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-route-quote * { min-width:0}

.f-route-quote button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-route-quote button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-route-quote :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-route-quote :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-route-quote input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-route-quote .vr,.f-route-quote .vc,.f-route-quote .seg,.f-route-quote .periods { display:flex; align-items:center; gap:9px}

.f-route-quote .vr { justify-content:space-between}

.f-route-quote .vc { flex:1}

.f-route-quote .vb { display:grid; gap:5px}

.f-route-quote .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-route-quote small,.f-route-quote .axis,.f-route-quote .vlabel,.f-route-quote dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-route-quote .vlabel,.f-route-quote dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-route-quote b { font-weight:560; letter-spacing:-.02em}

.f-route-quote .mono,.f-route-quote dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-route-quote .vline { height:1px; background:var(--ln)}

.f-route-quote button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-route-quote .vmain:hover { filter:brightness(1.1)}

.f-route-quote .seg,.f-route-quote .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-route-quote .seg button,.f-route-quote .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-route-quote .seg button:is([aria-selected=true],:hover),.f-route-quote .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-route-quote .up,.f-route-quote .acc { color:var(--acc)}

.f-route-quote .down { color:var(--dn)}

.f-route-quote .spark { width:100%; overflow:visible; display:block}

.f-route-quote .spark polygon { fill:currentColor; opacity:.09}

.f-route-quote .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-route-quote .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-route-quote .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-route-quote .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-route-quote .dot.off { background:var(--td)}

.f-route-quote .dot.pulse { animation:route-quote-motion 2.1s infinite}

.f-route-quote .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-route-quote .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-route-quote .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-route-quote .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-route-quote .vt { width:100%; display:block}

@keyframes route-quote-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-route-quote dl { display:grid; grid-template-columns:1fr 1fr; gap:1px; margin:0; background:var(--ln); border:1px solid var(--ln); border-radius:9px; overflow:hidden}
.f-route-quote dl div { background:#101112; padding:12px}
.f-route-quote dd { margin-top:6px}
 @media(prefers-reduced-motion:reduce) { .f-route-quote,.f-route-quote * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>{chains[i]}</b>
        <button aria-label="Reverse direction" onClick={() => pick(1 - i)}>
          <ArrowLeftRight size={15} />
        </button>
        <b>{chains[1 - i]}</b>
      </div>
      <input
        aria-label="USDC amount"
        type="number"
        min="0"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <dl>
        <Cell k="Fee" v={fees[i] + " USDC"} />
        <Cell k="Receive" v={Math.max(0, v - fees[i]).toFixed(2) + " USDC"} />
      </dl>
    </div>
  );
}
