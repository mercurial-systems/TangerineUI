"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

function Terrain({ paused = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = -Infinity;
    function draw(time) {
      const phase = paused || motion.matches ? 0 : time * 0.00032;
      ctx.clearRect(0, 0, 900, 240);
      for (let row = 0; row < 55; row++) {
        const z = row / 55;
        ctx.fillStyle = `rgba(124,255,210,${0.13 + 0.78 * Math.pow(Math.sin(z * Math.PI), 3)})`;
        const size = 1 + z * 1.25;
        for (let col = 0; col < 183; col++) {
          const x = col * 5 + (row % 2) * 2.5;
          const u = x / 900;
          const ripple = Math.sin(phase + u * 11 + z * 4);
          const ridge = Math.exp(
            -Math.pow((u - 0.68 + 0.17 * z + 0.035 * ripple) * 6, 2),
          );
          const y =
            94 +
            126 * z -
            100 * ridge +
            30 * Math.sin(u * 12 - 4 * z + 0.55 * ripple) +
            10 * ripple;
          ctx.fillRect(x, y, size, size);
        }
      }
    }
    function tick(t) {
      if (t - last > 55 || paused || motion.matches) {
        draw(t);
        last = t;
      }
      if (!(paused || motion.matches)) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    const restart = () => {
      observer.disconnect();
      observer.observe(canvas);
    };
    restart();
    motion.addEventListener("change", restart);
    return () => {
      motion.removeEventListener("change", restart);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return <canvas ref={ref} width="900" height="240" aria-hidden="true" />;
}

export default function SignalTerrain({ paused = false } = {}) {
  return (
    <div className="f-signal-terrain">
      <style>{`
.f-signal-terrain { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-signal-terrain * { box-sizing:border-box}
 .f-signal-terrain :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-signal-terrain button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-signal-terrain button:active { scale:.96}

.f-signal-terrain { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-signal-terrain * { min-width:0}

.f-signal-terrain button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-signal-terrain button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-signal-terrain :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-signal-terrain :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-signal-terrain input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-signal-terrain .vr,.f-signal-terrain .vc,.f-signal-terrain .seg,.f-signal-terrain .periods { display:flex; align-items:center; gap:9px}

.f-signal-terrain .vr { justify-content:space-between}

.f-signal-terrain .vc { flex:1}

.f-signal-terrain .vb { display:grid; gap:5px}

.f-signal-terrain .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-signal-terrain small,.f-signal-terrain .axis,.f-signal-terrain .vlabel,.f-signal-terrain dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-signal-terrain .vlabel,.f-signal-terrain dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-signal-terrain b { font-weight:560; letter-spacing:-.02em}

.f-signal-terrain .mono,.f-signal-terrain dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-signal-terrain .vline { height:1px; background:var(--ln)}

.f-signal-terrain button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-signal-terrain .vmain:hover { filter:brightness(1.1)}

.f-signal-terrain .seg,.f-signal-terrain .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-signal-terrain .seg button,.f-signal-terrain .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-signal-terrain .seg button:is([aria-selected=true],:hover),.f-signal-terrain .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-signal-terrain .up,.f-signal-terrain .acc { color:var(--acc)}

.f-signal-terrain .down { color:var(--dn)}

.f-signal-terrain .spark { width:100%; overflow:visible; display:block}

.f-signal-terrain .spark polygon { fill:currentColor; opacity:.09}

.f-signal-terrain .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-signal-terrain .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-signal-terrain .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-signal-terrain .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-signal-terrain .dot.off { background:var(--td)}

.f-signal-terrain .dot.pulse { animation:signal-terrain-motion 2.1s infinite}

.f-signal-terrain .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-signal-terrain .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-signal-terrain .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-signal-terrain .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-signal-terrain .vt { width:100%; display:block}

@keyframes signal-terrain-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-signal-terrain { overflow:hidden; background:#050909}
.f-signal-terrain canvas { width:150%; margin:-5% -25%; display:block}
.f-signal-terrain { width:100%; height:100%; min-height:180px; padding:0; border:none; border-radius:0; background:#040807}
.f-signal-terrain canvas { width:145%; margin-left:-22%}
 @media(prefers-reduced-motion:reduce) { .f-signal-terrain,.f-signal-terrain * { animation:none!important; transition:none!important}
}

`}</style>
      <Terrain paused={paused} />
    </div>
  );
}
