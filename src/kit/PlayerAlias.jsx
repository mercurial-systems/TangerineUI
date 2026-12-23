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
function Dices(props) {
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
          d="M17 3l4.5 4.5-4.5 4.5-4.5-4.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M5.5 9h6a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1 -2.5 2.5h-6a2.5 2.5 0 0 1 -2.5 -2.5v-6a2.5 2.5 0 0 1 2.5 -2.5Z" />
      </g>
      <path d="M6 12h.01" strokeWidth="1.8" />
      <path d="M8.5 14.5h.01" strokeWidth="1.8" />
      <path d="M11 17h.01" strokeWidth="1.8" />
      <path d="M17 3l4.5 4.5-4.5 4.5-4.5-4.5ZM16.1 7.5a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z" />
    </BridleIcon>
  );
}
function Identicon({ address, size = 40 }) {
  let h = 2166136261;
  const bits = [];
  for (let r = 0; r < 4; r++)
    for (const ch of address) {
      h ^= ch.charCodeAt(0) + r;
      h = Math.imul(h, 16777619) >>> 0;
      bits.push(h);
    }
  const cells = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 3; x++) {
      const v = bits[((y * 3 + x) * 7) % bits.length];
      if (v % 5 < 2) continue;
      const o = 0.45 + (v % 7) / 12;
      cells.push(
        <rect
          key={y * 7 + x}
          x={x + 1}
          y={y + 1}
          width="1"
          height="1"
          fill="#fff"
          opacity={o}
        />,
      );
      if (x < 2)
        cells.push(
          <rect
            key={y * 7 + 5 - x}
            x={5 - x}
            y={y + 1}
            width="1"
            height="1"
            fill="#fff"
            opacity={o}
          />,
        );
    }
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <rect width="7" height="7" fill="#141414" />
      {cells}
    </svg>
  );
}

export default function PlayerAlias({ initial = "Shadow", onChange } = {}) {
  const [v, set] = useState(initial);
  return (
    <div className="f-player-alias">
      <style>{`
.f-player-alias { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-player-alias * { box-sizing:border-box}
 .f-player-alias :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-player-alias button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-player-alias button:active { scale:.96}

.f-player-alias { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-player-alias * { min-width:0}

.f-player-alias button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-player-alias button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-player-alias :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-player-alias :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-player-alias input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-player-alias .vr,.f-player-alias .vc,.f-player-alias .seg,.f-player-alias .periods { display:flex; align-items:center; gap:9px}

.f-player-alias .vr { justify-content:space-between}

.f-player-alias .vc { flex:1}

.f-player-alias .vb { display:grid; gap:5px}

.f-player-alias .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-player-alias small,.f-player-alias .axis,.f-player-alias .vlabel,.f-player-alias dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-player-alias .vlabel,.f-player-alias dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-player-alias b { font-weight:560; letter-spacing:-.02em}

.f-player-alias .mono,.f-player-alias dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-player-alias .vline { height:1px; background:var(--ln)}

.f-player-alias button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-player-alias .vmain:hover { filter:brightness(1.1)}

.f-player-alias .seg,.f-player-alias .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-player-alias .seg button,.f-player-alias .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-player-alias .seg button:is([aria-selected=true],:hover),.f-player-alias .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-player-alias .up,.f-player-alias .acc { color:var(--acc)}

.f-player-alias .down { color:var(--dn)}

.f-player-alias .spark { width:100%; overflow:visible; display:block}

.f-player-alias .spark polygon { fill:currentColor; opacity:.09}

.f-player-alias .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-player-alias .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-player-alias .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-player-alias .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-player-alias .dot.off { background:var(--td)}

.f-player-alias .dot.pulse { animation:player-alias-motion 2.1s infinite}

.f-player-alias .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-player-alias .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-player-alias .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-player-alias .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-player-alias .vt { width:100%; display:block}

@keyframes player-alias-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-player-alias .identicon rect:not(:first-child) { fill:var(--acc)}
.f-player-alias { --acc:#c6a5ff}
 @media(prefers-reduced-motion:reduce) { .f-player-alias,.f-player-alias * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vc">
        <Identicon address={v || "0"} size={56} />
        <div className="vb">
          <small>PLAYER ID</small>
          <b>{v || "Anonymous"}</b>
        </div>
      </div>
      <div className="vr">
        <input
          aria-label="Player alias"
          maxLength="22"
          value={v}
          onChange={(e) => {
            set(e.target.value);
            onChange?.(e.target.value);
          }}
        />
        <button
          aria-label="Randomize alias"
          onClick={() => {
            const id = "Echo-" + Math.floor(Math.random() * 9999);
            set(id);
            onChange?.(id);
          }}
        >
          <Dices size={17} />
        </button>
      </div>
    </div>
  );
}
