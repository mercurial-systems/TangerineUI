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
function Bell(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M15.6 5.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M12 3a6 6 0 0 0-6 6v4l-1.8 3.2a.6.6 0 0 0 .5.9h14.6a.6.6 0 0 0 .5-.9L18 13V9a6 6 0 0 0-6-6ZM9.8 20.2a2.3 2.3 0 0 0 4.4 0" />
      </g>
      <path d="M15.6 5.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z" />
    </BridleIcon>
  );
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

export default function AlertSwitches({
  options = ["Price alerts", "Order fills", "Weekly digest"],
  initial = [true, true, false],
  onChange,
} = {}) {
  const [v, set] = useState(initial);
  return (
    <div className="f-alert-switches">
      <style>{`
.f-alert-switches { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-alert-switches * { box-sizing:border-box}
 .f-alert-switches :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-alert-switches button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-alert-switches button:active { scale:.96}

.f-alert-switches { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-alert-switches * { min-width:0}

.f-alert-switches button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-alert-switches button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-alert-switches :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-alert-switches :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-alert-switches input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-alert-switches .vr,.f-alert-switches .vc,.f-alert-switches .seg,.f-alert-switches .periods { display:flex; align-items:center; gap:9px}

.f-alert-switches .vr { justify-content:space-between}

.f-alert-switches .vc { flex:1}

.f-alert-switches .vb { display:grid; gap:5px}

.f-alert-switches .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-alert-switches small,.f-alert-switches .axis,.f-alert-switches .vlabel,.f-alert-switches dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-alert-switches .vlabel,.f-alert-switches dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-alert-switches b { font-weight:560; letter-spacing:-.02em}

.f-alert-switches .mono,.f-alert-switches dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-alert-switches .vline { height:1px; background:var(--ln)}

.f-alert-switches button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-alert-switches .vmain:hover { filter:brightness(1.1)}

.f-alert-switches .seg,.f-alert-switches .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-alert-switches .seg button,.f-alert-switches .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-alert-switches .seg button:is([aria-selected=true],:hover),.f-alert-switches .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-alert-switches .up,.f-alert-switches .acc { color:var(--acc)}

.f-alert-switches .down { color:var(--dn)}

.f-alert-switches .spark { width:100%; overflow:visible; display:block}

.f-alert-switches .spark polygon { fill:currentColor; opacity:.09}

.f-alert-switches .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-alert-switches .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-alert-switches .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-alert-switches .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-alert-switches .dot.off { background:var(--td)}

.f-alert-switches .dot.pulse { animation:alert-switches-motion 2.1s infinite}

.f-alert-switches .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-alert-switches .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-alert-switches .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-alert-switches .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-alert-switches .vt { width:100%; display:block}

@keyframes alert-switches-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-alert-switches button[role=switch] { padding:0; background:none; border:none; gap:10px}
.f-alert-switches button[role=switch]>span { width:34px; height:20px; background:#303436; position:relative; border-radius:30px}
.f-alert-switches button[role=switch]>span span { position:absolute; top:4px; left:4px; width:12px; height:12px; background:#eee; border-radius:4px; transition:left .2s}
.f-alert-switches button[aria-checked=true]>span { background:var(--acc)}
.f-alert-switches button[aria-checked=true]>span span { background:#080808; left:18px}
.f-alert-switches .vb { gap:14px}
 @media(prefers-reduced-motion:reduce) { .f-alert-switches,.f-alert-switches * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>Notifications</b>
        <Bell size={16} />
      </div>
      <div className="vline" />
      <div className="vb">
        {options.map((x, j) => (
          <div className="vr" key={x}>
            <span>{x}</span>
            <Switch
              ariaLabel={x}
              on={!!v[j]}
              onChange={(on) => {
                const next = [...v];
                next[j] = on;
                set(next);
                onChange?.(next);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
