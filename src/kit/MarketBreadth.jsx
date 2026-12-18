"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useId,
} from "react";

const periods = { m5: "5m", h1: "1h", h6: "6h", h24: "24h" };
const percent = (n) => (n > 0 ? "+" : "") + (n * 100).toFixed(2) + "%";
function MarketPulse({ coins }) {
  const [period, setPeriod] = useState("h24");
  const [focus, setFocus] = useState("");
  const data = useMemo(() => {
    const ranked = coins
      .flatMap((coin) => {
        const { chg, vol } = coin.windows[period];
        return chg != null && Number.isFinite(chg) ? [{ coin, chg, vol }] : [];
      })
      .sort((a, b) => b.coin.mcapSol - a.coin.mcapSol)
      .slice(0, 80)
      .sort((a, b) => b.chg - a.chg);
    const up = ranked.filter((x) => x.chg > 0).length;
    const down = ranked.filter((x) => x.chg < 0).length;
    const peak = Math.max(0.000001, ...ranked.map((x) => Math.abs(x.chg)));
    return { ranked, up, down, peak };
  }, [coins, period]);
  const { ranked, up, down, peak } = data;
  const current = ranked.find((x) => x.coin.mint === focus);
  const movers = current
    ? [current]
    : ranked.length > 1
      ? [ranked[0], ranked[ranked.length - 1]]
      : ranked;
  const controls = (
    <div className="periods">
      {Object.keys(periods).map((k) => (
        <button
          key={k}
          aria-pressed={k === period}
          onClick={() => setPeriod(k)}
        >
          {periods[k]}
        </button>
      ))}
    </div>
  );
  return (
    <section className="breadth" aria-label="Market pulse">
      <div>
        <strong>Market pulse</strong>
        {controls}
      </div>
      <div className="distribution">
        <div>
          <span>▲ {up} rising</span>
          <small>TOP {ranked.length} BY MARKET CAP</small>
          <span>▼ {down} falling</span>
        </div>
        <div
          className="spectrum"
          onMouseLeave={() => setFocus("")}
          onBlur={() => setFocus("")}
        >
          {!ranked.length && <small>No price data</small>}
          {ranked.map(({ coin, chg }) => (
            <button
              key={coin.mint}
              aria-label={coin.symbol + " " + percent(chg)}
              onMouseEnter={() => setFocus(coin.mint)}
              onFocus={() => setFocus(coin.mint)}
              onClick={() => setFocus(coin.mint)}
              style={{
                color:
                  chg > 0 ? "var(--up)" : chg < 0 ? "var(--dn)" : "var(--td)",
              }}
            >
              <i
                style={{
                  height: Math.max(5, (100 * Math.abs(chg)) / peak) + "%",
                }}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="leaders">
        {movers.map(({ coin, chg }) => (
          <span key={coin.mint}>
            {coin.symbol} <b>{percent(chg)}</b>
          </span>
        ))}
      </div>
    </section>
  );
}
export default function MarketBreadth({ assets = [] } = {}) {
  const coins = assets.length
    ? assets
    : Array.from({ length: 48 }, (_, n) => ({
        mint: String(n),
        symbol: "T" + (n + 1),
        mcapSol: n,
        windows: Object.fromEntries(
          Object.keys(periods).map((p, k) => [
            p,
            { chg: Math.sin(n * 2 + k) * 0.08 + 0.009, vol: n },
          ]),
        ),
      }));
  return (
    <div className="f-market-breadth">
      <style>{`
.f-market-breadth { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-market-breadth * { box-sizing:border-box}
 .f-market-breadth :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-market-breadth button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-market-breadth button:active { scale:.96}

.f-market-breadth { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-market-breadth * { min-width:0}

.f-market-breadth button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-market-breadth button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-market-breadth :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-market-breadth :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-market-breadth input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-market-breadth .vr,.f-market-breadth .vc,.f-market-breadth .seg,.f-market-breadth .periods { display:flex; align-items:center; gap:9px}

.f-market-breadth .vr { justify-content:space-between}

.f-market-breadth .vc { flex:1}

.f-market-breadth .vb { display:grid; gap:5px}

.f-market-breadth .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-market-breadth small,.f-market-breadth .axis,.f-market-breadth .vlabel,.f-market-breadth dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-market-breadth .vlabel,.f-market-breadth dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-market-breadth b { font-weight:560; letter-spacing:-.02em}

.f-market-breadth .mono,.f-market-breadth dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-market-breadth .vline { height:1px; background:var(--ln)}

.f-market-breadth button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-market-breadth .vmain:hover { filter:brightness(1.1)}

.f-market-breadth .seg,.f-market-breadth .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-market-breadth .seg button,.f-market-breadth .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-market-breadth .seg button:is([aria-selected=true],:hover),.f-market-breadth .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-market-breadth .up,.f-market-breadth .acc { color:var(--acc)}

.f-market-breadth .down { color:var(--dn)}

.f-market-breadth .spark { width:100%; overflow:visible; display:block}

.f-market-breadth .spark polygon { fill:currentColor; opacity:.09}

.f-market-breadth .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-market-breadth .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-market-breadth .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-market-breadth .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-market-breadth .dot.off { background:var(--td)}

.f-market-breadth .dot.pulse { animation:market-breadth-motion 2.1s infinite}

.f-market-breadth .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-market-breadth .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-market-breadth .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-market-breadth .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-market-breadth .vt { width:100%; display:block}

@keyframes market-breadth-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-market-breadth { width:min(92%,490px); padding:20px; gap:14px}
.f-market-breadth .breadth,.f-market-breadth .distribution { display:grid; gap:18px}
.f-market-breadth .breadth>div:first-child,.f-market-breadth .distribution>div:first-child,.f-market-breadth .leaders { display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap}
.f-market-breadth .distribution>div:first-child,.f-market-breadth .leaders { font:11px var(--font-mono)}
.f-market-breadth .distribution span:first-child { color:var(--up)}
.f-market-breadth .distribution span:last-child { color:var(--dn)}
.f-market-breadth .spectrum { display:flex; gap:2px; height:78px; align-items:center}
.f-market-breadth .spectrum button { padding:0; flex:1; background:none; border:none; height:100%}
.f-market-breadth .spectrum i { width:100%; display:block; background:currentColor; transition:height .3s}
.f-market-breadth .spectrum button:is(:hover,:focus) i { background:white}
 @media(prefers-reduced-motion:reduce) { .f-market-breadth,.f-market-breadth * { animation:none!important; transition:none!important}
}

`}</style>
      <MarketPulse coins={coins} />
    </div>
  );
}
