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
const Bookmark = (props) => (
  <BridleIcon {...props}>
    <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4.5L6 21ZM12 6.6Q12.9 8.9 15.2 9.8Q12.9 10.7 12 13Q11.1 10.7 8.8 9.8Q11.1 8.9 12 6.6Z" />
  </BridleIcon>
);
function Stat({ k, v, cls }) {
  return (
    <div className="stat">
      <div className="k">{k}</div>
      <div className={`v ${cls ?? ""}`}>{v}</div>
    </div>
  );
}

const countdown = (ms) => new Date(ms).toISOString().slice(11, 19);
function Countdown({ to, done = "Ended" }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return <span className="mono">…</span>;
  return (
    <span className="mono">{to - now > 0 ? countdown(to - now) : done}</span>
  );
}

export default function EditionDrop({
  title = "Fold study",
  seconds = 7200,
  onSave,
} = {}) {
  const [to] = useState(() => Date.now() + seconds * 1000);
  const [saved, set] = useState(false);
  return (
    <div className="f-edition-drop">
      <style>{`
.f-edition-drop { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-edition-drop * { box-sizing:border-box}
 .f-edition-drop :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-edition-drop button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-edition-drop button:active { scale:.96}

.f-edition-drop { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-edition-drop * { min-width:0}

.f-edition-drop button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-edition-drop button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-edition-drop :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-edition-drop :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-edition-drop input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-edition-drop .vr,.f-edition-drop .vc,.f-edition-drop .seg,.f-edition-drop .periods { display:flex; align-items:center; gap:9px}

.f-edition-drop .vr { justify-content:space-between}

.f-edition-drop .vc { flex:1}

.f-edition-drop .vb { display:grid; gap:5px}

.f-edition-drop .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-edition-drop small,.f-edition-drop .axis,.f-edition-drop .vlabel,.f-edition-drop dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-edition-drop .vlabel,.f-edition-drop dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-edition-drop b { font-weight:560; letter-spacing:-.02em}

.f-edition-drop .mono,.f-edition-drop dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-edition-drop .vline { height:1px; background:var(--ln)}

.f-edition-drop button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-edition-drop .vmain:hover { filter:brightness(1.1)}

.f-edition-drop .seg,.f-edition-drop .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-edition-drop .seg button,.f-edition-drop .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-edition-drop .seg button:is([aria-selected=true],:hover),.f-edition-drop .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-edition-drop .up,.f-edition-drop .acc { color:var(--acc)}

.f-edition-drop .down { color:var(--dn)}

.f-edition-drop .spark { width:100%; overflow:visible; display:block}

.f-edition-drop .spark polygon { fill:currentColor; opacity:.09}

.f-edition-drop .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-edition-drop .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-edition-drop .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-edition-drop .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-edition-drop .dot.off { background:var(--td)}

.f-edition-drop .dot.pulse { animation:edition-drop-motion 2.1s infinite}

.f-edition-drop .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-edition-drop .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-edition-drop .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-edition-drop .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-edition-drop .vt { width:100%; display:block}

@keyframes edition-drop-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-edition-drop { width:min(92%,490px); padding:20px; gap:14px}
.f-edition-drop .k { color:var(--td); font-size:11px; margin-bottom:4px}
.f-edition-drop .v { font:16px var(--font-mono)}
 @media(prefers-reduced-motion:reduce) { .f-edition-drop,.f-edition-drop * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <b>{title} / 08</b>
        <button
          aria-label="Save edition"
          aria-pressed={saved}
          onClick={() => {
            set(!saved);
            onSave?.(!saved);
          }}
        >
          <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <svg
        viewBox="0 0 400 116"
        style={{ width: "100%", background: "#251714", borderRadius: 7 }}
      >
        {Array.from({ length: 62 }, (_, i) => (
          <ellipse
            key={i}
            cx={32 + i * 5.5}
            cy={58 + 28 * Math.sin(i * 0.12)}
            rx={58}
            ry={36}
            transform={"rotate(" + i * 3 + " " + (32 + i * 5.5) + " 58)"}
            stroke={"hsl(" + (14 + i * 0.5) + " 98% " + (48 + i * 0.45) + "%)"}
            fill="#20100f"
          />
        ))}
      </svg>
      <div className="vr">
        <Stat k="Edition" v="08 / 24" />
        <Stat k="Closes in" v={<Countdown to={to} />} />
      </div>
    </div>
  );
}
