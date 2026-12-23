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
const Blocks = (props) => (
  <BridleIcon {...props}>
    <path d="M4.64 8.25L12 12.5L12 21L4.64 16.75ZM19.36 8.25L12 12.5L12 21L19.36 16.75ZM12 4L19.36 8.25L12 12.5L4.64 8.25Z" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Bars({
  data,
  height = 120,
  onPick,
  fmt = (v) => String(v),
  hotLast = true,
}) {
  const [hover, setHover] = useState(null);
  const max = Math.max(1, ...data.map((d) => d.v));
  const hd = hover != null ? data[hover] : null;
  return (
    <div className="relative" style={{ height }}>
      <div className="flex h-full items-end gap-[2px]">
        {data.map((d, i) => {
          const hot = hotLast && i === data.length - 1;
          return (
            <button
              key={d.k}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onClick={() => onPick?.(d.k)}
              aria-label={`${d.k}: ${fmt(d.v)}`}
              className="group relative flex h-full min-w-[3px] flex-1 items-end focus-visible:outline-none"
            >
              <span
                className={cn(
                  "w-full rounded-t-[1px] transition-[height,background] duration-500",
                  hot
                    ? "bg-[var(--heat)] shadow-[0_0_14px_rgb(255_107_44/.6)]"
                    : hover === i
                      ? "bg-[#edebe5]"
                      : "bg-[#4a4842] group-hover:bg-[#edebe5]",
                )}
                style={{ height: `${Math.max(2, (d.v / max) * 100)}%` }}
              />
            </button>
          );
        })}
      </div>
      {hd && (
        <div className="pointer-events-none absolute -top-2 right-0 -translate-y-full rounded-[3px] border border-line2 bg-[#0c0c0b] px-2 py-1 text-[11.5px]">
          <span className="num">
            {typeof hd.k === "number" ? `#${hd.k.toLocaleString()}` : hd.k}
          </span>{" "}
          <span className="text-muted-foreground">
            · {fmt(hd.v)}
            {hd.sub ? ` · ${hd.sub}` : ""}
          </span>
        </div>
      )}
    </div>
  );
}

function Meter({ value, max = 100, className, hot }) {
  const p = Math.max(0, Math.min(1, value / max));
  return (
    <div
      className={cn(
        "relative h-2 overflow-hidden rounded-[1px] bg-[#141413]",
        className,
      )}
    >
      <div
        className={cn(
          "h-full transition-[width] duration-700",
          hot ? "bg-[var(--heat)]" : "bg-[#cfccc3]",
        )}
        style={{ width: `${p * 100}%` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(90deg, transparent 0 9px, #030303 9px 10px)",
        }}
      />
    </div>
  );
}

export default function BlockInspector({
  counts = [
    22, 26, 23, 27, 32, 29, 34, 43, 42, 36, 39, 38, 46, 41, 42, 50, 55, 52, 63,
    64, 60, 67, 61, 60, 65, 70, 76, 73, 83, 78, 80, 86,
  ],
} = {}) {
  const [i, pick] = useState(counts.length - 1);
  return (
    <div className="f-block-inspector">
      <style>{`
.f-block-inspector { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-block-inspector * { box-sizing:border-box}
 .f-block-inspector :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-block-inspector button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-block-inspector button:active { scale:.96}

.f-block-inspector { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-block-inspector * { min-width:0}

.f-block-inspector button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-block-inspector button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-block-inspector :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-block-inspector :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-block-inspector input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-block-inspector .vr,.f-block-inspector .vc,.f-block-inspector .seg,.f-block-inspector .periods { display:flex; align-items:center; gap:9px}

.f-block-inspector .vr { justify-content:space-between}

.f-block-inspector .vc { flex:1}

.f-block-inspector .vb { display:grid; gap:5px}

.f-block-inspector .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-block-inspector small,.f-block-inspector .axis,.f-block-inspector .vlabel,.f-block-inspector dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-block-inspector .vlabel,.f-block-inspector dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-block-inspector b { font-weight:560; letter-spacing:-.02em}

.f-block-inspector .mono,.f-block-inspector dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-block-inspector .vline { height:1px; background:var(--ln)}

.f-block-inspector button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-block-inspector .vmain:hover { filter:brightness(1.1)}

.f-block-inspector .seg,.f-block-inspector .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-block-inspector .seg button,.f-block-inspector .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-block-inspector .seg button:is([aria-selected=true],:hover),.f-block-inspector .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-block-inspector .up,.f-block-inspector .acc { color:var(--acc)}

.f-block-inspector .down { color:var(--dn)}

.f-block-inspector .spark { width:100%; overflow:visible; display:block}

.f-block-inspector .spark polygon { fill:currentColor; opacity:.09}

.f-block-inspector .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-block-inspector .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-block-inspector .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-block-inspector .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-block-inspector .dot.off { background:var(--td)}

.f-block-inspector .dot.pulse { animation:block-inspector-motion 2.1s infinite}

.f-block-inspector .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-block-inspector .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-block-inspector .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-block-inspector .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-block-inspector .vt { width:100%; display:block}

@keyframes block-inspector-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-block-inspector { width:min(92%,490px); padding:20px; gap:14px}
.f-block-inspector .relative { position:relative}
.f-block-inspector .flex { display:flex; height:100%; gap:3px; align-items:flex-end}
.f-block-inspector .flex button { border:0; padding:0; background:none; flex:1}
.f-block-inspector .flex button span { background:#484741; width:100%}
.f-block-inspector .flex button:last-child span { background:var(--heat)}
.f-block-inspector .flex button:hover span { background:white}
.f-block-inspector .pointer-events-none { position:absolute; right:0; bottom:100%; background:#171714; padding:4px 9px; pointer-events:none; font:11px var(--font-mono)}
.f-block-inspector .track { position:relative; height:8px; background:var(--p3)}
.f-block-inspector .track>div { height:100%; background:var(--heat)}
.f-block-inspector .track>div+div { position:absolute; inset:0; background-color:transparent}
 @media(prefers-reduced-motion:reduce) { .f-block-inspector,.f-block-inspector * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <Blocks size={17} />
          Block activity
        </div>
        <small>LAST {counts.length}</small>
      </div>
      <Bars
        data={counts.map((v, i) => ({ k: i + 1, v }))}
        height={82}
        onPick={(n) => pick(n - 1)}
      />
      <div className="vr">
        <small>BLOCK #{1892160 + i}</small>
        <b>{counts[i] * 12} transactions</b>
      </div>
      <Meter value={counts[i]} className="track" hot />
    </div>
  );
}
