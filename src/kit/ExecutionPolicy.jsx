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
const ShieldCheck = (props) => (
  <BridleIcon {...props}>
    <path d="M12 2.8 19.5 5.5v6c0 4.7-3.2 8.4-7.5 9.9-4.3-1.5-7.5-5.2-7.5-9.9v-6ZM8.5 12l2.5 2.5 4.5-5" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Seg({ value, onChange, opts, mono, className }) {
  return (
    <div className={cn("seg", mono && "mono", className)} role="tablist">
      {opts.map((o) => {
        const [v, l] = Array.isArray(o) ? o : [o, o];
        return (
          <button
            key={String(v)}
            type="button"
            role="tab"
            aria-selected={value === v}
            data-on={value === v}
            onClick={() => onChange(v)}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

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

export default function ExecutionPolicy({
  options = ["Ask", "Allow", "Deny"],
  tools = ["Read files", "Write files", "Run commands"],
  onChange,
} = {}) {
  const [v, set] = useState(["Allow", "Ask", "Deny"]);
  return (
    <div className="f-execution-policy">
      <style>{`
.f-execution-policy { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-execution-policy * { box-sizing:border-box}
 .f-execution-policy :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-execution-policy button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-execution-policy button:active { scale:.96}

.f-execution-policy { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-execution-policy * { min-width:0}

.f-execution-policy button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-execution-policy button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-execution-policy :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-execution-policy :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-execution-policy input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-execution-policy .vr,.f-execution-policy .vc,.f-execution-policy .seg,.f-execution-policy .periods { display:flex; align-items:center; gap:9px}

.f-execution-policy .vr { justify-content:space-between}

.f-execution-policy .vc { flex:1}

.f-execution-policy .vb { display:grid; gap:5px}

.f-execution-policy .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-execution-policy small,.f-execution-policy .axis,.f-execution-policy .vlabel,.f-execution-policy dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-execution-policy .vlabel,.f-execution-policy dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-execution-policy b { font-weight:560; letter-spacing:-.02em}

.f-execution-policy .mono,.f-execution-policy dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-execution-policy .vline { height:1px; background:var(--ln)}

.f-execution-policy button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-execution-policy .vmain:hover { filter:brightness(1.1)}

.f-execution-policy .seg,.f-execution-policy .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-execution-policy .seg button,.f-execution-policy .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-execution-policy .seg button:is([aria-selected=true],:hover),.f-execution-policy .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-execution-policy .up,.f-execution-policy .acc { color:var(--acc)}

.f-execution-policy .down { color:var(--dn)}

.f-execution-policy .spark { width:100%; overflow:visible; display:block}

.f-execution-policy .spark polygon { fill:currentColor; opacity:.09}

.f-execution-policy .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-execution-policy .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-execution-policy .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-execution-policy .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-execution-policy .dot.off { background:var(--td)}

.f-execution-policy .dot.pulse { animation:execution-policy-motion 2.1s infinite}

.f-execution-policy .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-execution-policy .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-execution-policy .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-execution-policy .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-execution-policy .vt { width:100%; display:block}

@keyframes execution-policy-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-execution-policy .seg button[data-on=true] { color:var(--acc)}
 @media(prefers-reduced-motion:reduce) { .f-execution-policy,.f-execution-policy * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vc">
        <ShieldCheck size={16} />
        Tool permissions
      </div>
      {tools.map((x, j) => (
        <div key={x} className="vb">
          <small>{x}</small>
          <Seg
            value={v[j]}
            opts={options}
            onChange={(val) => {
              const next = [...v];
              next[j] = val;
              set(next);
              onChange?.(next);
            }}
          />
        </div>
      ))}
    </div>
  );
}
