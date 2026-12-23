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
const AudioLines = (props) => (
  <BridleIcon {...props}>
    <path d="M3 12 5 10 7 6 9 9 11 4 13 8 15 5.5 17 9.5 19 8 21 12 19 16 17 14.5 15 18.5 13 16 11 20 9 15 7 18 5 14ZM14 3v18" />
  </BridleIcon>
);
const Pause = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 5h1A1.5 1.5 0 0 1 10 6.5v11A1.5 1.5 0 0 1 8.5 19h-1A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5ZM15.5 5h1A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 15.5 5Z" />
  </BridleIcon>
);
const Play = (props) => (
  <BridleIcon {...props}>
    <path d="M7 5.7v12.6a1 1 0 0 0 1.5.85l9.8-6.3a1 1 0 0 0 0-1.7L8.5 4.85A1 1 0 0 0 7 5.7Z" />
  </BridleIcon>
);
const Upload = (props) => (
  <BridleIcon {...props}>
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 15V4M7.5 8.5 12 4l4.5 4.5" />
  </BridleIcon>
);

export default function VoiceNote({ src = "" } = {}) {
  const [v, set] = useState("");
  useEffect(
    () => () => {
      if (v) URL.revokeObjectURL(v);
    },
    [v],
  );
  const file = v || src,
    audio = useRef(null),
    [playing, play] = useState(false),
    [pos, progress] = useState(0),
    [failed, error] = useState(false);
  return (
    <div className="f-voice-note">
      <style>{`
.f-voice-note { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-voice-note * { box-sizing:border-box}
 .f-voice-note :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-voice-note button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-voice-note button:active { scale:.96}
 .f-voice-note { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-voice-note :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-voice-note button:disabled { opacity:.48; cursor:default}
.f-voice-note { --acc:#91dafa}
.f-voice-note { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-voice-note section,.f-voice-note header,.f-voice-note form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-voice-note section b { margin-right:auto; font-weight:550}

.f-voice-note small { color:#aaaab5; font-size:12px}

.f-voice-note svg { width:17px; height:17px; color:var(--acc)}

.f-voice-note button,.f-voice-note a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-voice-note button:hover,.f-voice-note a:hover { background:#ffffff20}

.f-voice-note button:disabled { opacity:.5}

.f-voice-note button[aria-pressed=true],.f-voice-note button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-voice-note input,.f-voice-note textarea,.f-voice-note select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-voice-note p,.f-voice-note pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-voice-note summary { cursor:pointer}

.f-voice-note progress { width:100%; accent-color:#ff7941; height:9px}

.f-voice-note article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-voice-note input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-voice-note audio { width:100%}
.f-voice-note { letter-spacing:-.015em}
.f-voice-note section b { font-weight:560}
.f-voice-note small { font-size:11.5px}
.f-voice-note section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-voice-note section+audio+section { flex-wrap:nowrap}
.f-voice-note div { height:44px; display:flex; align-items:center; gap:3px; flex:1}
.f-voice-note i { background:#716581; flex:1; border-radius:6px}
.f-voice-note label { display:flex; align-items:center; position:relative; justify-content:center; gap:8px; font-size:12px; cursor:pointer; border-top:1px solid #ffffff14; padding-top:12px; color:#d9c7ef}
.f-voice-note label input { position:absolute; inset:0; opacity:0; cursor:pointer}
.f-voice-note button { border-radius:50%; padding:12px; background:#c7b0ff}
.f-voice-note button svg { color:#1a1327}
.f-voice-note { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-voice-note :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-voice-note { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-voice-note small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-voice-note strong { letter-spacing:-.045em; font-weight:520}
.f-voice-note b { font-weight:550}
.f-voice-note input { accent-color:var(--acc)}
.f-voice-note :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-voice-note :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-voice-note :is(input,textarea)::placeholder { color:#898f8c}
.f-voice-note :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-voice-note button { border-radius:8px; box-shadow:none}
.f-voice-note button:hover { filter:brightness(1.16)}
.f-voice-note input[type=checkbox] { accent-color:var(--acc)}
.f-voice-note section svg { color:var(--acc)}
.f-voice-note>section>small { font:10.5px var(--mono)}
.f-voice-note>section:first-of-type { padding-bottom:10px; border-bottom:1px solid var(--ln)}
.f-voice-note>section:first-of-type>b { font-size:13px; letter-spacing:-.015em}
.f-voice-note>section:first-of-type>svg { color:var(--acc)}
.f-voice-note i { background:var(--ice); border-radius:1px}
.f-voice-note button { background:#15222c; color:var(--ice)}
.f-voice-note label { font:11px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-voice-note,.f-voice-note * { animation:none!important; transition:none!important}
}

`}</style>
      <section>
        <AudioLines />
        <b>Voice note</b>
        <small>{playing ? "Playing" : file ? "Ready" : "Audio"}</small>
      </section>
      <audio
        ref={audio}
        src={file || undefined}
        onTimeUpdate={(e) =>
          progress(e.target.currentTime / Math.max(0.01, e.target.duration))
        }
        onPause={() => play(false)}
        onPlay={() => play(true)}
        onEnded={() => progress(0)}
      />
      <section>
        <button
          disabled={!file}
          aria-label={playing ? "Pause" : "Play"}
          onClick={() =>
            playing
              ? audio.current.pause()
              : audio.current.play().catch(() => error(true))
          }
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <div>
          {Array.from({ length: 39 }, (_, i) => (
            <i
              key={i}
              style={{
                height: 7 + Math.abs(Math.sin(i * 4) * Math.cos(i * 0.21)) * 32,
                background: i / 39 < pos ? "#daa8ff" : "",
              }}
            />
          ))}
        </div>
      </section>
      <label>
        <Upload />
        {file ? "Replace audio" : "Choose an audio file"}
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => {
            const f = e.target.files[0];
            if (f) {
              set(URL.createObjectURL(f));
              error(false);
              progress(0);
            }
          }}
        />
      </label>
      {failed && <small>Cannot play this audio format.</small>}
    </div>
  );
}
