"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const cn = (...tokens) => tokens.filter(Boolean).join(" ");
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

export default function ContextMeter({ used = 36420, limit = 128000 } = {}) {
  return (
    <div className="f-context-meter">
      <style>{`
.f-context-meter { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-context-meter * { box-sizing:border-box}
 .f-context-meter :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-context-meter button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-context-meter button:active { scale:.96}

.f-context-meter { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-context-meter * { min-width:0}

.f-context-meter button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-context-meter button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-context-meter :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-context-meter :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-context-meter input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-context-meter .vr,.f-context-meter .vc,.f-context-meter .seg,.f-context-meter .periods { display:flex; align-items:center; gap:9px}

.f-context-meter .vr { justify-content:space-between}

.f-context-meter .vc { flex:1}

.f-context-meter .vb { display:grid; gap:5px}

.f-context-meter .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-context-meter small,.f-context-meter .axis,.f-context-meter .vlabel,.f-context-meter dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-context-meter .vlabel,.f-context-meter dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-context-meter b { font-weight:560; letter-spacing:-.02em}

.f-context-meter .mono,.f-context-meter dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-context-meter .vline { height:1px; background:var(--ln)}

.f-context-meter button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-context-meter .vmain:hover { filter:brightness(1.1)}

.f-context-meter .seg,.f-context-meter .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-context-meter .seg button,.f-context-meter .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-context-meter .seg button:is([aria-selected=true],:hover),.f-context-meter .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-context-meter .up,.f-context-meter .acc { color:var(--acc)}

.f-context-meter .down { color:var(--dn)}

.f-context-meter .spark { width:100%; overflow:visible; display:block}

.f-context-meter .spark polygon { fill:currentColor; opacity:.09}

.f-context-meter .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-context-meter .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-context-meter .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-context-meter .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-context-meter .dot.off { background:var(--td)}

.f-context-meter .dot.pulse { animation:context-meter-motion 2.1s infinite}

.f-context-meter .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-context-meter .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-context-meter .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-context-meter .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-context-meter .vt { width:100%; display:block}

@keyframes context-meter-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-context-meter .track { position:relative; height:14px; background:var(--p3)}
.f-context-meter .track>div:first-child { height:100%; background:var(--heat)}
.f-context-meter .track>div+div { position:absolute; inset:0}
 @media(prefers-reduced-motion:reduce) { .f-context-meter,.f-context-meter * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <small>CONTEXT WINDOW</small>
        <span className="vtag">
          {Math.round((used / Math.max(1, limit)) * 100)}%
        </span>
      </div>
      <span className="vnum">{used.toLocaleString()}</span>
      <Meter value={used} max={Math.max(1, limit)} className="track" hot />
      <small>
        {Math.max(0, limit - used).toLocaleString()} tokens available
      </small>
    </div>
  );
}
