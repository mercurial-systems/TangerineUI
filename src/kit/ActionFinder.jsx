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
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
const cn = (...tokens) => tokens.filter(Boolean).join(" ");
function Kbd({ className, ...rest }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] border border-ln2 bg-p2 px-1 font-mono text-[10.5px] leading-none text-tm",
        className,
      )}
      {...rest}
    />
  );
}

export default function ActionFinder({
  items = ["Create workspace", "Invite member", "View settings"],
  onChoose,
} = {}) {
  const [q, query] = useState("");
  const [v, set] = useState("");
  const found = items.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  const choose = (x) => {
    if (x) {
      set(x);
      onChoose?.(x);
    }
  };
  return (
    <div className="f-action-finder">
      <style>{`
.f-action-finder { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-action-finder * { box-sizing:border-box}
 .f-action-finder :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-action-finder button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-action-finder button:active { scale:.96}

.f-action-finder { --acc:#2fe6a7; --acc-t:#02140f; --acc-soft:#2fe6a723; --up:var(--acc); --dn:#ff7789; --red:var(--dn); --ln:#ffffff18; --ln2:#ffffff22; --ln3:#ffffff42; --p2:#161719; --p3:#2a2b2c; --tx:#f4f5f3; --tm:#c6cbc9; --td:#949b99; --font-mono:ui-monospace,Menlo,monospace; --heat:#ff793e; --ice:#91dafa; --ink-4:#282b2e; --nogo:#fa7474; --caution:#ffd275; --foreground:#fbf8f0; --border-strong:#292a2b; color-scheme:dark; color:var(--tx); font:450 13px/1.45 "Inter Variable",Inter,system-ui,sans-serif; letter-spacing:-.015em; font-variant-numeric:tabular-nums; display:grid; justify-content:stretch; align-content:center; gap:15px; width:min(90%,340px); min-width:0; box-sizing:border-box; border:1px solid var(--ln2); background:#090a0b; border-radius:15px; padding:19px; box-shadow:0 12px 32px #0003; isolation:isolate}

.f-action-finder * { min-width:0}

.f-action-finder button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid var(--ln2); background:#ffffff04; border-radius:8px; padding:8px 12px}

.f-action-finder button:hover { background:#ffffff11; border-color:var(--ln3); color:white}

.f-action-finder :focus-visible { outline:2px solid var(--acc); outline-offset:2px}

.f-action-finder :is(input,textarea,select) { background:var(--p2); border:1px solid var(--ln); border-radius:8px; padding:10px; width:100%}

.f-action-finder input[type=range] { padding:0; accent-color:var(--acc); margin:4px 0}

.f-action-finder .vr,.f-action-finder .vc,.f-action-finder .seg,.f-action-finder .periods { display:flex; align-items:center; gap:9px}

.f-action-finder .vr { justify-content:space-between}

.f-action-finder .vc { flex:1}

.f-action-finder .vb { display:grid; gap:5px}

.f-action-finder .vnum { font-size:clamp(25px,3vw,35px); font-weight:500; line-height:1.12; letter-spacing:-.058em}

.f-action-finder small,.f-action-finder .axis,.f-action-finder .vlabel,.f-action-finder dt { color:var(--td); font:11px/1.45 var(--font-mono); letter-spacing:0}

.f-action-finder .vlabel,.f-action-finder dt { text-transform:uppercase; letter-spacing:.09em; font-size:10px}

.f-action-finder b { font-weight:560; letter-spacing:-.02em}

.f-action-finder .mono,.f-action-finder dd { font-family:var(--font-mono); letter-spacing:0; margin:0}

.f-action-finder .vline { height:1px; background:var(--ln)}

.f-action-finder button.vmain { background:var(--acc); color:#080b0a; border-color:transparent; font-weight:600}

.f-action-finder .vmain:hover { filter:brightness(1.1)}

.f-action-finder .seg,.f-action-finder .periods { background:#141516; border-radius:8px; padding:3px; gap:2px}

.f-action-finder .seg button,.f-action-finder .periods button { border:none; color:var(--td); font-size:11px; background:none; padding:5px 8px; border-radius:6px; flex:1}

.f-action-finder .seg button:is([aria-selected=true],:hover),.f-action-finder .periods button:is([aria-pressed=true],:hover) { background:#2a2b2c; color:#fff}

.f-action-finder .up,.f-action-finder .acc { color:var(--acc)}

.f-action-finder .down { color:var(--dn)}

.f-action-finder .spark { width:100%; overflow:visible; display:block}

.f-action-finder .spark polygon { fill:currentColor; opacity:.09}

.f-action-finder .spark polyline { stroke:currentColor; stroke-width:1.35; fill:none}

.f-action-finder .vtag { font:11px var(--font-mono); display:inline-flex; gap:6px; align-items:center; white-space:nowrap; border-radius:24px; border:1px solid var(--ln2); padding:4px 8px}

.f-action-finder .livedot { color:var(--acc); display:inline-flex; align-items:center; gap:7px; font-size:11px}

.f-action-finder .dot { width:6px; height:6px; background:currentColor; border-radius:50%}

.f-action-finder .dot.off { background:var(--td)}

.f-action-finder .dot.pulse { animation:action-finder-motion 2.1s infinite}

.f-action-finder .axis { display:flex; justify-content:space-between; margin-top:9px}

.f-action-finder .identicon { border:1px solid var(--ln); border-radius:8px; flex-shrink:0}

.f-action-finder .meter { height:6px; background:var(--p3); overflow:hidden; border-radius:5px}

.f-action-finder .meter i { display:block; background:var(--acc); height:100%; transition:width .4s}

.f-action-finder .vt { width:100%; display:block}

@keyframes action-finder-motion { 0% { box-shadow:0 0 0 0 var(--acc-soft)}
85%,100% { box-shadow:0 0 0 8px transparent}
}

.f-action-finder kbd { font:11px var(--font-mono); color:var(--td); background:#18191a; padding:3px 5px; border-radius:5px; border:1px solid var(--ln)}
.f-action-finder button { border:none}
.f-action-finder { gap:5px}
 @media(prefers-reduced-motion:reduce) { .f-action-finder,.f-action-finder * { animation:none!important; transition:none!important}
}

`}</style>
      <div className="vr">
        <input
          aria-label="Find action"
          placeholder="Find an action…"
          value={q}
          onChange={(e) => query(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") choose(found[0]);
            if (e.key === "Escape") query("");
          }}
        />
        <Kbd>Esc</Kbd>
      </div>
      {found.map((x, j) => (
        <button className="vr" key={x} onClick={() => choose(x)}>
          {x}
          {v === x ? (
            <Check size={14} className="up" />
          ) : j === 0 ? (
            <Kbd>↵</Kbd>
          ) : null}
        </button>
      ))}
      {!found.length && <small>No actions found</small>}
    </div>
  );
}
