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

export default function TransferReview({
  chains = ["Solana", "Base"],
  amount = 420,
  onConfirm,
} = {}) {
  const [i, pick] = useState(0);
  const [ok, set] = useState(false);
  const [done, confirm] = useState(false);
  useEffect(() => {
    set(false);
    confirm(false);
  }, [i]);
  return (
    <div className="f-transfer-review">
      <style>{`
.f-transfer-review { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-transfer-review * { box-sizing:border-box}
 .f-transfer-review :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-transfer-review button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-transfer-review button:active { scale:.96}

.f-transfer-review { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-transfer-review * { min-width:0}

.f-transfer-review button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-transfer-review button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-transfer-review :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-transfer-review :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-transfer-review input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-transfer-review .vr,.f-transfer-review .vc,.f-transfer-review .seg,.f-transfer-review .periods { display:flex; align-items:center; gap:9px}

.f-transfer-review .vr { justify-content:space-between}

.f-transfer-review .vc { flex:1}

.f-transfer-review .vb { display:grid; gap:5px}

.f-transfer-review .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-transfer-review small,.f-transfer-review .axis,.f-transfer-review .vlabel,.f-transfer-review dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-transfer-review .vlabel,.f-transfer-review dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-transfer-review b { font-weight:560; letter-spacing:-.02em}

.f-transfer-review .mono,.f-transfer-review dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-transfer-review .vline { height:1px; background:var(--ln)}

.f-transfer-review button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-transfer-review .vmain:hover { filter:brightness(1.1)}

.f-transfer-review .seg,.f-transfer-review .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-transfer-review .seg button,.f-transfer-review .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-transfer-review .seg button:is([aria-selected=true],:hover),.f-transfer-review .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-transfer-review .up,.f-transfer-review .acc { color:var(--acc)}

.f-transfer-review .down { color:var(--dn)}

.f-transfer-review .spark { width:100%; overflow:visible; display:block}

.f-transfer-review .spark polygon { fill:currentColor; opacity:.09}

.f-transfer-review .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-transfer-review .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-transfer-review .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-transfer-review .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-transfer-review .dot.off { background:var(--td)}

.f-transfer-review .dot.pulse { animation:transfer-review-motion 2.1s infinite}

.f-transfer-review .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-transfer-review .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-transfer-review .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-transfer-review .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-transfer-review .vt { width:100%; display:block}

@keyframes transfer-review-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-transfer-review { width:min(92%,490px); padding:20px; gap:14px}
.f-transfer-review dl { display:grid; grid-template-columns:1fr 1fr; gap:1px; margin:0; background:var(--ln); border:1px solid var(--ln); border-radius:9px; overflow:hidden}
.f-transfer-review dl div { background:#101112; padding:12px}
.f-transfer-review dd { margin-top:6px}
.f-transfer-review button[role=switch] { padding:0; background:none; border:none; gap:10px}
.f-transfer-review button[role=switch]>span { width:34px; height:20px; background:#303436; position:relative; border-radius:30px}
.f-transfer-review button[role=switch]>span span { position:absolute; top:4px; left:4px; width:12px; height:12px; background:#eee; border-radius:4px; transition:left .2s}
.f-transfer-review button[aria-checked=true]>span { background:var(--acc)}
.f-transfer-review button[aria-checked=true]>span span { background:#080808; left:18px}
.f-transfer-review button:disabled { opacity:.5}
 @media(prefers-reduced-motion:reduce) { .f-transfer-review,.f-transfer-review * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>{chains[i]}</b>
        <button aria-label="Reverse direction" onClick={() => pick(1 - i)}>
          <ArrowLeftRight size={15} />
        </button>
        <b>{chains[1 - i]}</b>
      </div>
      <span className="vnum">{amount} USDC</span>
      <dl>
        <Cell k="Network fee" v="0.14 USDC" />
        <Cell k="Arrival" v="~2 min" />
      </dl>
      <Switch label="Address verified" on={ok} onChange={set} disabled={done} />
      <button
        disabled={!ok || done}
        className="vmain"
        onClick={() => {
          confirm(true);
          onConfirm?.(chains[i], chains[1 - i], amount);
        }}
      >
        {done ? "Reviewed" : "Confirm review"}
      </button>
    </div>
  );
}
