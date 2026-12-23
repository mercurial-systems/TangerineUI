"use client";
import React, { useState, useEffect, useRef } from "react";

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
const ArrowUp = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20V5M6 11l6-6 6 6" />
  </BridleIcon>
);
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

export default function ChatApp({
  title = "Assistant",
  respond = (q) => "Demo received " + q,
} = {}) {
  const [v, set] = useState(["AI · How can I help?"]);
  const ref = useRef();
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [v]);
  return (
    <div className="f-chat-app">
      <style>{`
.f-chat-app { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-chat-app * { box-sizing:border-box}
 .f-chat-app :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-chat-app button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-chat-app button:active { scale:.96}
 .f-chat-app { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-chat-app :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-chat-app button:disabled { opacity:.48; cursor:default}
.f-chat-app svg.identicon { border-radius:7px; border:1px solid var(--ln2); width:auto; height:auto; flex-shrink:0; stroke:none}
.f-chat-app .identicon rect:not(:first-child) { fill:var(--acc)}
.f-chat-app { --acc:#b7a3ff}
.f-chat-app { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-chat-app section,.f-chat-app header,.f-chat-app form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-chat-app section b { margin-right:auto; font-weight:550}

.f-chat-app small { color:#aaaab5; font-size:12px}

.f-chat-app svg { width:17px; height:17px; color:var(--acc)}

.f-chat-app button,.f-chat-app a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-chat-app button:hover,.f-chat-app a:hover { background:#ffffff20}

.f-chat-app button:disabled { opacity:.5}

.f-chat-app button[aria-pressed=true],.f-chat-app button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-chat-app input,.f-chat-app textarea,.f-chat-app select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-chat-app p,.f-chat-app pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-chat-app summary { cursor:pointer}

.f-chat-app progress { width:100%; accent-color:#ff7941; height:9px}

.f-chat-app article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-chat-app input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-chat-app input { flex:1}
.f-chat-app article { max-height:78px}
.f-chat-app { letter-spacing:-.015em}
.f-chat-app section b { font-weight:560}
.f-chat-app small { font-size:11.5px}
.f-chat-app section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-chat-app article { max-height:100px; background:transparent; padding:0; display:grid; gap:9px}
.f-chat-app article p { padding:7px 12px; border-radius:12px 12px 12px 2px; background:#303039; width:fit-content; max-width:93%}
.f-chat-app article p[data-side=user] { background:#553da1; justify-self:end; border-radius:12px 12px 2px 12px}
.f-chat-app form button { background:#c6b5ff; border-radius:50%; padding:9px}
.f-chat-app form button svg { color:#221a34}
.f-chat-app { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-chat-app :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-chat-app { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-chat-app small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-chat-app strong { letter-spacing:-.045em; font-weight:520}
.f-chat-app b { font-weight:550}
.f-chat-app input { accent-color:var(--acc)}
.f-chat-app :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-chat-app :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-chat-app :is(input,textarea)::placeholder { color:#898f8c}
.f-chat-app :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-chat-app button { border-radius:8px; box-shadow:none}
.f-chat-app button:hover { filter:brightness(1.16)}
.f-chat-app input[type=checkbox] { accent-color:var(--acc)}
.f-chat-app section svg { color:var(--acc)}
.f-chat-app>section>small { font:10.5px var(--mono)}
.f-chat-app>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-chat-app>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-chat-app>section:first-of-type>svg { color:var(--acc)}
.f-chat-app article p { border-radius:8px; background:#121213; border:1px solid var(--ln)}
.f-chat-app form button { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
 @media(prefers-reduced-motion:reduce) { .f-chat-app,.f-chat-app * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <Identicon address={title} size={25} />
        <b>{title}</b>
        <button onClick={() => set([])}>Clear</button>
      </section>
      <article ref={ref}>
        {v.slice(-4).map((x, i) => (
          <p key={i} data-side={x.startsWith("You") ? "user" : "bot"}>
            {x}
          </p>
        ))}
      </article>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const input = e.target.elements.q.value;
          e.target.reset();
          set((a) => [...a, "You · " + input]);
          try {
            let reply = await respond(input);
            set((a) => [...a, "AI · " + reply]);
          } catch {
            set((a) => [...a, "Response failed"]);
          }
        }}
      >
        <input name="q" placeholder="Ask a question" required />
        <button aria-label="Send">
          <ArrowUp />
        </button>
      </form>
    </div>
  );
}
