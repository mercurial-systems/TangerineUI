"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const ACCENT = "var(--acc)";
function LeverageSlider({ value, max, onChange }) {
  const track = useRef(null);
  const [dragging, setDragging] = useState(false);
  const top = Math.max(1, max);
  const clamp = (n) => Math.min(top, Math.max(1, Math.round(n)));
  const share = top > 1 ? (clamp(value) - 1) / (top - 1) : 1;
  const fromPointer = useCallback(
    (clientX) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width <= 0) return;
      const x = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      onChange(clamp(1 + x * (top - 1)));
    },
    [top, onChange],
  );
  const down = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    fromPointer(e.clientX);
  };
  const move = (e) => {
    if (dragging) fromPointer(e.clientX);
  };
  const up = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };
  const key = (e) => {
    const step = {
      ArrowRight: 1,
      ArrowUp: 1,
      ArrowLeft: -1,
      ArrowDown: -1,
      PageUp: 10,
      PageDown: -10,
    };
    if (e.key in step) onChange(clamp(value + step[e.key]));
    else if (e.key === "Home") onChange(1);
    else if (e.key === "End") onChange(top);
    else return;
    e.preventDefault();
  };
  const nice = (n) =>
    n >= 10 ? Math.round(n / 5) * 5 : Math.max(1, Math.round(n));
  const marks = [
    ...new Set([
      1,
      ...[0.25, 0.5, 0.75].map((f) => nice(1 + f * (top - 1))),
      top,
    ]),
  ].filter((m) => m >= 1 && m <= top);
  return (
    <div style={{ userSelect: "none" }}>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="Leverage"
        aria-valuemin={1}
        aria-valuemax={top}
        aria-valuenow={clamp(value)}
        aria-valuetext={`${clamp(value)}x leverage`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        className="lev-slider"
        style={{
          position: "relative",
          height: 26,
          cursor: dragging ? "grabbing" : "pointer",
          touchAction: "none",
          borderRadius: 999,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 11,
            height: 4,
            borderRadius: 999,
            background: "var(--p3)",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 0,
            top: 11,
            height: 4,
            width: `${share * 100}%`,
            borderRadius: 999,
            background: ACCENT,
            transition: dragging ? "none" : "width 120ms ease-out",
          }}
        />

        {marks.map((m) => {
          const at = top > 1 ? (m - 1) / (top - 1) : 0;
          return (
            <div
              key={m}
              style={{
                position: "absolute",
                top: 9,
                left: `calc(${at * 100}% - 1px)`,
                width: 2,
                height: 8,
                borderRadius: 1,
                background: m <= value ? "var(--acc-t)" : "var(--ln3)",
                opacity: m <= value ? 0.5 : 1,
                pointerEvents: "none",
              }}
            />
          );
        })}

        <div
          style={{
            position: "absolute",
            top: 4,
            left: `calc(${share * 100}% - 9px)`,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: "var(--tx)",
            border: `3px solid ${ACCENT}`,
            boxShadow: dragging
              ? "0 0 0 6px var(--acc-soft), 0 2px 8px rgba(0,0,0,0.6)"
              : "0 2px 8px rgba(0,0,0,0.6)",
            transform: dragging ? "scale(1.12)" : "scale(1)",
            transition: dragging
              ? "transform 80ms"
              : "left 120ms ease-out, transform 120ms",
            pointerEvents: "none",
          }}
        >
          {dragging && (
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                padding: "3px 7px",
                borderRadius: 6,
                background: ACCENT,
                color: "var(--acc-t)",
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: "nowrap",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {clamp(value)}X
            </div>
          )}
        </div>
      </div>

      <div style={{ position: "relative", height: 14, marginTop: 4 }}>
        {marks.map((m) => {
          const at = top > 1 ? (m - 1) / (top - 1) : 0;
          const edge = at === 0 ? "0%" : at === 1 ? "-100%" : "-50%";
          return (
            <button
              key={m}
              type="button"
              onClick={() => onChange(m)}
              tabIndex={-1}
              style={{
                position: "absolute",
                left: `${at * 100}%`,
                transform: `translateX(${edge})`,
                background: "none",
                border: 0,
                padding: 0,
                fontSize: 8.5,
                fontWeight: m === clamp(value) ? 800 : 500,
                color: m === clamp(value) ? ACCENT : "var(--td)",
                cursor: "pointer",
                letterSpacing: "0.3px",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {m}X
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function LeverageControl({
  maximum = 50,
  initial = 12,
  onChange,
} = {}) {
  const [v, set] = useState(initial);
  const top = Math.max(1, maximum);
  useEffect(() => set(Math.min(top, Math.max(1, initial))), [initial, top]);
  return (
    <div className="f-leverage-control">
      <style>{`
.f-leverage-control { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-leverage-control * { box-sizing:border-box}
 .f-leverage-control :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-leverage-control button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-leverage-control button:active { scale:.96}

.f-leverage-control { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-leverage-control * { min-width:0}

.f-leverage-control button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-leverage-control button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-leverage-control :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-leverage-control :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-leverage-control input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-leverage-control .vr,.f-leverage-control .vc,.f-leverage-control .seg,.f-leverage-control .periods { display:flex; align-items:center; gap:9px}

.f-leverage-control .vr { justify-content:space-between}

.f-leverage-control .vc { flex:1}

.f-leverage-control .vb { display:grid; gap:5px}

.f-leverage-control .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-leverage-control small,.f-leverage-control .axis,.f-leverage-control .vlabel,.f-leverage-control dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-leverage-control .vlabel,.f-leverage-control dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-leverage-control b { font-weight:560; letter-spacing:-.02em}

.f-leverage-control .mono,.f-leverage-control dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-leverage-control .vline { height:1px; background:var(--ln)}

.f-leverage-control button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-leverage-control .vmain:hover { filter:brightness(1.1)}

.f-leverage-control .seg,.f-leverage-control .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-leverage-control .seg button,.f-leverage-control .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-leverage-control .seg button:is([aria-selected=true],:hover),.f-leverage-control .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-leverage-control .up,.f-leverage-control .acc { color:var(--acc)}

.f-leverage-control .down { color:var(--dn)}

.f-leverage-control .spark { width:100%; overflow:visible; display:block}

.f-leverage-control .spark polygon { fill:currentColor; opacity:.09}

.f-leverage-control .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-leverage-control .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-leverage-control .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-leverage-control .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-leverage-control .dot.off { background:var(--td)}

.f-leverage-control .dot.pulse { animation:leverage-control-motion 2.1s infinite}

.f-leverage-control .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-leverage-control .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-leverage-control .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-leverage-control .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-leverage-control .vt { width:100%; display:block}

@keyframes leverage-control-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-leverage-control .lev-slider~div button { font-size:10px!important}
 @media(prefers-reduced-motion:reduce) { .f-leverage-control,.f-leverage-control * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <span className="vlabel">Leverage</span>
        <b className="vnum">{v}×</b>
      </div>
      <LeverageSlider
        value={v}
        max={top}
        onChange={(x) => {
          set(x);
          onChange?.(x);
        }}
      />
      <div className="vline" />
      <div className="vr">
        <small>Initial margin</small>
        <b className="mono">{(100 / v).toFixed(2)}%</b>
      </div>
    </div>
  );
}
