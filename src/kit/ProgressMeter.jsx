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
function HardDrive(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}2`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M9.7 10.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M5.5 3.5h13a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-12a2.5 2.5 0 0 1 2.5 -2.5ZM6 10.5a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z" />
      <g mask={`url(#${id}2)`}>
        <path d="M12.03 7.68A3 3 0 0 1 13.82 11.53" />
      </g>
      <path d="M9.7 10.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0ZM17.5 17 13.8 13.3" />
      <path d="M17.5 17h.01" strokeWidth="2" />
    </BridleIcon>
  );
}
function ProgressBar({ value, tone = "gold", busy = false, label }) {
  const calm =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shown = value === null ? 0 : Math.min(1, Math.max(0, value));
  const colour =
    tone === "good"
      ? "var(--os-good)"
      : tone === "bad"
        ? "var(--os-bad)"
        : tone === "idle"
          ? "var(--os-ink-4)"
          : "var(--os-gold)";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value === null ? undefined : Math.round(shown * 100)}
      className="preserve-theme-color relative h-[6px] w-full overflow-hidden rounded-full"
      style={{ background: "rgba(242, 241, 237, 0.08)" }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${shown * 100}%`,
          background: colour,
          transition: calm ? undefined : "width 0.3s var(--os-ease)",
        }}
      />
      {busy && value === null && !calm ? (
        <div
          className="absolute inset-0 animate-pulse rounded-full"
          style={{ background: colour, opacity: 0.35 }}
        />
      ) : null}
    </div>
  );
}

export default function ProgressMeter({ label = "Storage", value = 64 } = {}) {
  return (
    <div className="f-progress-meter">
      <style>{`
.f-progress-meter { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-progress-meter * { box-sizing:border-box}
 .f-progress-meter :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-progress-meter button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-progress-meter button:active { scale:.96}

.f-progress-meter { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-progress-meter * { min-width:0}

.f-progress-meter button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-progress-meter button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-progress-meter :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-progress-meter :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-progress-meter input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-progress-meter .vr,.f-progress-meter .vc,.f-progress-meter .seg,.f-progress-meter .periods { display:flex; align-items:center; gap:9px}

.f-progress-meter .vr { justify-content:space-between}

.f-progress-meter .vc { flex:1}

.f-progress-meter .vb { display:grid; gap:5px}

.f-progress-meter .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-progress-meter small,.f-progress-meter .axis,.f-progress-meter .vlabel,.f-progress-meter dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-progress-meter .vlabel,.f-progress-meter dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-progress-meter b { font-weight:560; letter-spacing:-.02em}

.f-progress-meter .mono,.f-progress-meter dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-progress-meter .vline { height:1px; background:var(--ln)}

.f-progress-meter button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-progress-meter .vmain:hover { filter:brightness(1.1)}

.f-progress-meter .seg,.f-progress-meter .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-progress-meter .seg button,.f-progress-meter .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-progress-meter .seg button:is([aria-selected=true],:hover),.f-progress-meter .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-progress-meter .up,.f-progress-meter .acc { color:var(--acc)}

.f-progress-meter .down { color:var(--dn)}

.f-progress-meter .spark { width:100%; overflow:visible; display:block}

.f-progress-meter .spark polygon { fill:currentColor; opacity:.09}

.f-progress-meter .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-progress-meter .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-progress-meter .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-progress-meter .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-progress-meter .dot.off { background:var(--td)}

.f-progress-meter .dot.pulse { animation:progress-meter-motion 2.1s infinite}

.f-progress-meter .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-progress-meter .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-progress-meter .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-progress-meter .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-progress-meter .vt { width:100%; display:block}

@keyframes progress-meter-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-progress-meter { --os-gold:#d8b95c; --os-ease:ease}
.f-progress-meter [role=progressbar] { height:7px; border-radius:10px; overflow:hidden}
.f-progress-meter [role=progressbar]>div { height:100%; border-radius:inherit}
 @media(prefers-reduced-motion:reduce) { .f-progress-meter,.f-progress-meter * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <div className="vc">
          <HardDrive size={16} />
          {label}
        </div>
        <small>{value}%</small>
      </div>
      <ProgressBar value={value / 100} label={label} />
    </div>
  );
}
