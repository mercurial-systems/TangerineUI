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

function LiveDot({ on = true, label }) {
  return (
    <span className="livedot" title={label ?? (on ? "live" : "offline")}>
      <span className={`dot ${on ? "pulse" : "off"}`} />
      {label && <span className="l">{label}</span>}
    </span>
  );
}

function UptimeBars({ days }) {
  if (!days?.length)
    return <div className="dim2 small">No uptime history.</div>;
  const avg = days.reduce((a, d) => a + d.up, 0) / days.length;
  return (
    <div>
      <div
        role="img"
        aria-label={`Uptime, last ${days.length} days: ${(avg * 100).toFixed(2)} % average`}
        style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 40 }}
      >
        {days.map((d) => (
          <div
            key={d.day}
            title={`${new Date(d.day).toLocaleDateString()}: ${(d.up * 100).toFixed(2)} %`}
            style={{
              flex: 1,
              minWidth: 2,
              height: `${Math.max(12, d.up * 100)}%`,
              borderRadius: 2,
              background: d.up >= 0.99 ? "var(--acc)" : "var(--red)",
              opacity: d.up >= 0.99 ? 0.85 : 0.5 + d.up / 2,
            }}
          />
        ))}
      </div>
      <div className="axis">
        <span>{days.length} days</span>
        <span className="mono">{(avg * 100).toFixed(2)} % average</span>
      </div>
    </div>
  );
}

function Tabs({ items, value, onChange }) {
  return (
    <div className="seg" role="tablist">
      {items.map(([k, l]) => (
        <button
          key={k}
          role="tab"
          aria-selected={value === k}
          className={value === k ? "on" : ""}
          onClick={() => onChange(k)}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function RegionMonitor({
  regions = ["London", "Tokyo", "Paris"],
  incidents = [5, 11],
} = {}) {
  const [i, pick] = useState(0);
  const days = Array.from({ length: i ? 60 : 30 }, (_, n) => ({
    day: new Date(Date.now() - (i ? 59 - n : 29 - n) * 86400000).toISOString(),
    up: incidents.includes(n) ? 0.76 : 1,
  }));
  const [region, set] = useState(0);
  return (
    <div className="f-region-monitor">
      <style>{`
.f-region-monitor { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-region-monitor * { box-sizing:border-box}
 .f-region-monitor :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-region-monitor button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-region-monitor button:active { scale:.96}

.f-region-monitor { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-region-monitor * { min-width:0}

.f-region-monitor button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-region-monitor button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-region-monitor :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-region-monitor :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-region-monitor input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-region-monitor .vr,.f-region-monitor .vc,.f-region-monitor .seg,.f-region-monitor .periods { display:flex; align-items:center; gap:9px}

.f-region-monitor .vr { justify-content:space-between}

.f-region-monitor .vc { flex:1}

.f-region-monitor .vb { display:grid; gap:5px}

.f-region-monitor .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-region-monitor small,.f-region-monitor .axis,.f-region-monitor .vlabel,.f-region-monitor dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-region-monitor .vlabel,.f-region-monitor dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-region-monitor b { font-weight:560; letter-spacing:-.02em}

.f-region-monitor .mono,.f-region-monitor dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-region-monitor .vline { height:1px; background:var(--ln)}

.f-region-monitor button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-region-monitor .vmain:hover { filter:brightness(1.1)}

.f-region-monitor .seg,.f-region-monitor .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-region-monitor .seg button,.f-region-monitor .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-region-monitor .seg button:is([aria-selected=true],:hover),.f-region-monitor .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-region-monitor .up,.f-region-monitor .acc { color:var(--acc)}

.f-region-monitor .down { color:var(--dn)}

.f-region-monitor .spark { width:100%; overflow:visible; display:block}

.f-region-monitor .spark polygon { fill:currentColor; opacity:.09}

.f-region-monitor .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-region-monitor .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-region-monitor .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-region-monitor .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-region-monitor .dot.off { background:var(--td)}

.f-region-monitor .dot.pulse { animation:region-monitor-motion 2.1s infinite}

.f-region-monitor .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-region-monitor .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-region-monitor .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-region-monitor .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-region-monitor .vt { width:100%; display:block}

@keyframes region-monitor-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-region-monitor { width:min(92%,490px); padding:20px; gap:14px}
.f-region-monitor { overflow:hidden; background:#050909}
.f-region-monitor canvas { width:150%; margin:-5% -25%; display:block}
.f-region-monitor .map { position:relative; overflow:hidden}
.f-region-monitor .map b { position:absolute; left:0; top:0}
.f-region-monitor canvas { margin:-2% -25%}
 @media(prefers-reduced-motion:reduce) { .f-region-monitor,.f-region-monitor * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <LiveDot label="Online" />
        <Tabs
          items={regions.map((x, j) => [j, x])}
          value={region}
          onChange={set}
        />
      </div>
      <div className="map">
        <Terrain />
        <b className="vnum">{[28, 92, 36][region]} ms</b>
      </div>
      <div className="vr">
        <small>API AVAILABILITY</small>
        <Tabs
          items={[
            [0, "30D"],
            [1, "60D"],
          ]}
          value={i}
          onChange={pick}
        />
      </div>
      <UptimeBars
        days={days.map((x, j) => days[(j + region * 4) % days.length])}
      />
    </div>
  );
}
