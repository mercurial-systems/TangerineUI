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
const ChevronDown = (props) => (
  <BridleIcon {...props}>
    <path d="M6 9l6 6 6-6" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function LiveDot({ tone = "green" }) {
  const bg =
    tone === "red"
      ? "bg-danger"
      : tone === "amber"
        ? "bg-warning"
        : tone === "dim"
          ? "bg-faint"
          : "bg-neon";
  return (
    <span className="relative inline-flex size-2 shrink-0">
      {tone === "green" && (
        <span className="absolute inset-0 animate-ping rounded-full bg-neon/60" />
      )}
      <span className={cn("relative size-2 rounded-full", bg)} />
    </span>
  );
}

function Chips({ value, onChange, opts, className }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {opts.map(([v, l, c]) => (
        <button
          key={String(v)}
          type="button"
          className="chip"
          data-on={value === v}
          onClick={() => onChange(v)}
        >
          {l}
          {c != null && <span className="ct">{c}</span>}
        </button>
      ))}
    </div>
  );
}

export default function ServiceDirectory({
  services = ["Relay", "Indexer", "Archive", "Gateway"],
  online = [true, true, false, true],
} = {}) {
  const [i, pick] = useState(0);
  const [at, open] = useState(-1);
  return (
    <div className="f-service-directory">
      <style>{`
.f-service-directory { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-service-directory * { box-sizing:border-box}
 .f-service-directory :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-service-directory button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-service-directory button:active { scale:.96}

.f-service-directory { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-service-directory * { min-width:0}

.f-service-directory button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-service-directory button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-service-directory :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-service-directory :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-service-directory input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-service-directory .vr,.f-service-directory .vc,.f-service-directory .seg,.f-service-directory .periods { display:flex; align-items:center; gap:9px}

.f-service-directory .vr { justify-content:space-between}

.f-service-directory .vc { flex:1}

.f-service-directory .vb { display:grid; gap:5px}

.f-service-directory .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-service-directory small,.f-service-directory .axis,.f-service-directory .vlabel,.f-service-directory dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-service-directory .vlabel,.f-service-directory dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-service-directory b { font-weight:560; letter-spacing:-.02em}

.f-service-directory .mono,.f-service-directory dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-service-directory .vline { height:1px; background:var(--ln)}

.f-service-directory button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-service-directory .vmain:hover { filter:brightness(1.1)}

.f-service-directory .seg,.f-service-directory .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-service-directory .seg button,.f-service-directory .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-service-directory .seg button:is([aria-selected=true],:hover),.f-service-directory .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-service-directory .up,.f-service-directory .acc { color:var(--acc)}

.f-service-directory .down { color:var(--dn)}

.f-service-directory .spark { width:100%; overflow:visible; display:block}

.f-service-directory .spark polygon { fill:currentColor; opacity:.09}

.f-service-directory .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-service-directory .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-service-directory .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-service-directory .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-service-directory .dot.off { background:var(--td)}

.f-service-directory .dot.pulse { animation:service-directory-motion 2.1s infinite}

.f-service-directory .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-service-directory .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-service-directory .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-service-directory .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-service-directory .vt { width:100%; display:block}

@keyframes service-directory-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-service-directory { width:min(92%,490px); padding:20px; gap:14px}
.f-service-directory { gap:8px}
.f-service-directory .flex { display:flex; gap:5px; flex-wrap:wrap}
.f-service-directory .chip { font-size:11px; padding:6px 9px}
.f-service-directory .ct { color:var(--td)}
.f-service-directory .chip[data-on=true] { background:#212322}
.f-service-directory .size-2 { display:block; width:7px; height:7px; border-radius:50%}
.f-service-directory .bg-danger { background:var(--dn)}
.f-service-directory .bg-neon { background:var(--acc); animation:service-directory-motion 2s infinite}
.f-service-directory .absolute { display:none}
.f-service-directory button[aria-expanded=true] svg { rotate:180deg}
 @media(prefers-reduced-motion:reduce) { .f-service-directory,.f-service-directory * { animation:none!important; transition:none!important}
}

`}</style>
      <Chips
        opts={[
          [0, "All", services.length],
          [1, "Online", online.filter(Boolean).length],
          [2, "Offline", online.filter((x) => !x).length],
        ]}
        value={i}
        onChange={pick}
      />
      {services.map((x, j) =>
        !i || i === (online[j] ? 1 : 2) ? (
          <div className="vb" key={x}>
            <button
              className="vr"
              aria-expanded={at === j}
              onClick={() => open(j === at ? -1 : j)}
            >
              <span className="vc">
                <LiveDot tone={online[j] ? "green" : "red"} />
                {x}
              </span>
              <ChevronDown size={14} />
            </button>
            {at === j && (
              <small>
                {online[j] ? "Accepting traffic" : "No heartbeat received"}
              </small>
            )}
          </div>
        ) : null,
      )}
    </div>
  );
}
