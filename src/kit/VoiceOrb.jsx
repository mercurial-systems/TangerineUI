"use client";
import React, { useState, useEffect, useRef } from "react";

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

export default function VoiceOrb({ onChange } = {}) {
  const [v, set] = useState(0);
  return (
    <div className="f-voice-orb">
      <style>{`
.f-voice-orb { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-voice-orb * { box-sizing:border-box}
 .f-voice-orb :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-voice-orb button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-voice-orb button:active { scale:.96}
 .f-voice-orb { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-voice-orb :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-voice-orb button:disabled { opacity:.48; cursor:default}
.f-voice-orb { --acc:#2fe6a7}
.f-voice-orb { width:min(290px,93%); background:linear-gradient(140deg,#232328,#0d0e0f); border:1px solid #ffffff19; border-radius:13px; padding:17px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-voice-orb section,.f-voice-orb header,.f-voice-orb form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-voice-orb section b { margin-right:auto; font-weight:550}

.f-voice-orb small { color:#aaaab5; font-size:12px}

.f-voice-orb svg { width:17px; height:17px; color:#ff9063}

.f-voice-orb button,.f-voice-orb a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-voice-orb button:hover,.f-voice-orb a:hover { background:#ffffff20}

.f-voice-orb button:disabled { opacity:.5}

.f-voice-orb button[aria-pressed=true],.f-voice-orb button.primaryAI { background:#ff7437; color:#1f1007; font-weight:600}

.f-voice-orb input,.f-voice-orb textarea,.f-voice-orb select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-voice-orb p,.f-voice-orb pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-voice-orb summary { cursor:pointer}

.f-voice-orb progress { width:100%; accent-color:#ff7941; height:9px}

.f-voice-orb article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-voice-orb input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-voice-orb { align-items:center; background:none; box-shadow:none; border:none; gap:22px}
.f-voice-orb button,.f-voice-orb button:hover,.f-voice-orb button[aria-pressed=true] { background:radial-gradient(circle at 32% 18%,#e9faff,#847bff 36%,#3010bd 64%,#80caff 91%); position:relative; width:119px; aspect-ratio:1; border-radius:50%; box-shadow:0 0 45px #6954ff88,inset -8px -6px 18px #ec90ff; transition:.6s}

.f-voice-orb i { position:absolute; inset:5px; border-radius:60% 35% 56% 32%; border:1px solid #dcffff88; box-shadow:inset 3px 6px 18px #55dbff; animation:voice-orb-motion 6s linear infinite}

.f-voice-orb i:nth-child(2) { animation-direction:reverse; inset:10px}
.f-voice-orb i:nth-child(3) { animation-delay:-2s}

.f-voice-orb button[aria-pressed=true] { scale:1.15}
.f-voice-orb button[aria-pressed=true] i { animation-duration:1.5s}
@keyframes voice-orb-motion { to { rotate:360deg}
}
.f-voice-orb { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-voice-orb :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-voice-orb { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-voice-orb small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-voice-orb strong { letter-spacing:-.045em; font-weight:520}
.f-voice-orb b { font-weight:550}
.f-voice-orb input { accent-color:var(--acc)}
.f-voice-orb :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-voice-orb :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-voice-orb :is(input,textarea)::placeholder { color:#898f8c}
.f-voice-orb :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-voice-orb button { border-radius:8px; box-shadow:none}
.f-voice-orb button:hover { filter:brightness(1.16)}
.f-voice-orb input[type=checkbox] { accent-color:var(--acc)}
.f-voice-orb section svg { color:var(--acc)}
.f-voice-orb>section>small { font:10.5px var(--mono)}
.f-voice-orb canvas { position:absolute; pointer-events:none; width:140%; left:-20%; bottom:0; z-index:-1; opacity:.52}
.f-voice-orb { overflow:hidden; background:#050a09; border:none}
.f-voice-orb button,.f-voice-orb button:hover,.f-voice-orb button[aria-pressed=true] { border-radius:50%; width:106px; height:106px; background:radial-gradient(circle at 32% 18%,#a6f5ff,#1b937a 36%,#021e1b 64%,#80caff 91%); box-shadow:inset -6px -8px 15px #72d3b288}
.f-voice-orb button i { box-shadow:inset 2px 3px 13px #65ffe5}
.f-voice-orb button[aria-pressed=true] { transform:scale(1.08)}
.f-voice-orb canvas { bottom:20px; opacity:.65}
.f-voice-orb small { color:var(--tx)}
 @media(prefers-reduced-motion:reduce) { .f-voice-orb,.f-voice-orb * { animation:none!important; transition:none!important}
}

`}</style>
      <Terrain paused={!v} />
      <button
        aria-label="Toggle voice animation"
        onClick={() => {
          set(!v);
          onChange?.(!v);
        }}
        aria-pressed={!!v}
      >
        <i />
        <i />
        <i />
      </button>
      <small>{v ? "Listening…" : "Tap to speak"}</small>
    </div>
  );
}
