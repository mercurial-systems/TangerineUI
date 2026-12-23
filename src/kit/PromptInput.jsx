"use client";
import React, { useState } from "react";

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
const FileText = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M8 11h4M8 14h8M8 17h6" />
  </BridleIcon>
);
const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BridleIcon>
);
const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);
function Sparkles(props) {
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
          d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 5.5Q12.1 10.9 17.5 13Q12.1 15.1 10 20.5Q7.9 15.1 2.5 13Q7.9 10.9 10 5.5Z" />
      </g>
      <path d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z" />
    </BridleIcon>
  );
}
const CodeXml = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 8h18M9.5 11.5 7 14l2.5 2.5M14.5 11.5 17 14l-2.5 2.5M13 11l-2 6" />
  </BridleIcon>
);
const ChevronDown = (props) => (
  <BridleIcon {...props}>
    <path d="M6 9l6 6 6-6" />
  </BridleIcon>
);
const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);
const ArrowUp = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20V5M6 11l6-6 6 6" />
  </BridleIcon>
);

export default function PromptInput({
  placeholder = "Ask anything…",
  onSend,
} = {}) {
  const [v, set] = useState(""),
    [done, sent] = useState(false),
    [mode, pick] = useState("Chat"),
    [file, attach] = useState(null);
  return (
    <div className="f-prompt-input">
      <style>{`
.f-prompt-input { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-prompt-input * { box-sizing:border-box}
 .f-prompt-input :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-prompt-input button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-prompt-input button:active { scale:.96}
 .f-prompt-input { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-prompt-input :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-prompt-input button:disabled { opacity:.48; cursor:default}
.f-prompt-input { --acc:#2fe6a7}
.f-prompt-input { width:min(330px,89%); background:#0c0d0e; border:1px solid #ffffff19; border-radius:13px; padding:20px; box-shadow:0 14px 32px #0004; color:#f6f5fa; color-scheme:dark; flex-direction:column; align-items:stretch; font-size:13px; gap:13px}

.f-prompt-input section,.f-prompt-input header,.f-prompt-input form { display:flex; align-items:center; gap:9px; flex-wrap:wrap}

.f-prompt-input section b { margin-right:auto; font-weight:550}

.f-prompt-input small { color:#aaaab5; font-size:12px}

.f-prompt-input svg { width:17px; height:17px; color:var(--acc)}

.f-prompt-input button,.f-prompt-input a { background:#ffffff0d; border:1px solid #ffffff12; border-radius:9px; padding:8px 11px; display:inline-flex; align-items:center; justify-content:center; gap:6px; font-size:12px; color:inherit; text-decoration:none}

.f-prompt-input button:hover,.f-prompt-input a:hover { background:#ffffff20}

.f-prompt-input button:disabled { opacity:.5}

.f-prompt-input button[aria-pressed=true],.f-prompt-input button.primaryAI { background:var(--acc); color:#211a32; font-weight:600}

.f-prompt-input input,.f-prompt-input textarea,.f-prompt-input select { background:#121215; border:1px solid #ffffff18; border-radius:9px; padding:10px; width:100%; min-width:0; resize:vertical}

.f-prompt-input p,.f-prompt-input pre { margin:0; white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.55; font-size:13px}

.f-prompt-input summary { cursor:pointer}

.f-prompt-input progress { width:100%; accent-color:#ff7941; height:9px}

.f-prompt-input article { background:#101013; padding:11px; border-radius:10px; max-height:105px; overflow:auto; overflow-wrap:anywhere}

.f-prompt-input input[type=checkbox] { width:auto; accent-color:#ff7535}

.f-prompt-input { box-shadow:0 0 0 5px #ffffff06,0 18px 46px #0004; border-color:#ffffff26; padding:13px}
.f-prompt-input form { min-width:0}
.f-prompt-input section { width:100%; gap:6px}
.f-prompt-input textarea { border:0; background:transparent; outline:none; resize:none; font-size:15px; padding:7px}
.f-prompt-input label { display:grid; place-items:center; border-radius:50%; width:32px; height:32px; background:#ffffff0c; cursor:pointer; position:relative}
.f-prompt-input label input { position:absolute; opacity:0; inset:0; width:100%; cursor:pointer}
.f-prompt-input label svg { color:#eee}
.f-prompt-input button { border-radius:13px; padding:7px 10px}
.f-prompt-input .primaryAI { border-radius:50%; width:33px; height:33px; padding:0; background:#faf9fc}
.f-prompt-input .primaryAI svg { color:#19111e; stroke-width:1.4}
.f-prompt-input button:disabled { opacity:.8}
.f-prompt-input form>button { overflow-wrap:anywhere; max-width:100%}
.f-prompt-input { letter-spacing:-.015em}
.f-prompt-input section b { font-weight:560}
.f-prompt-input small { font-size:11.5px}
.f-prompt-input section:first-of-type>b { font-size:14px; letter-spacing:-.02em}
.f-prompt-input { font-variant-numeric:tabular-nums; letter-spacing:-.015em}
.f-prompt-input :focus-visible { outline:2px solid #7ce6bf; outline-offset:2px}
.f-prompt-input { border:1px solid var(--ln2); border-radius:14px; background:var(--p0); padding:18px; min-width:0; color:var(--tx); box-shadow:none; font-size:13px}
.f-prompt-input small { font:11px/1.5 var(--mono); color:var(--t4)}
.f-prompt-input strong { letter-spacing:-.045em; font-weight:520}
.f-prompt-input b { font-weight:550}
.f-prompt-input input { accent-color:var(--acc)}
.f-prompt-input :is(input:not([type=checkbox],[type=range],[type=radio],[type=color],[type=file]),textarea,select) { background:var(--p1); color:var(--tx); border:1px solid var(--ln2); border-radius:8px; font-weight:450}
.f-prompt-input :is(input,textarea,select):focus { border-color:var(--acc); outline:none}
.f-prompt-input :is(input,textarea)::placeholder { color:#898f8c}
.f-prompt-input :is(input,textarea,select) { min-width:0; accent-color:var(--acc)}
.f-prompt-input button { border-radius:8px; box-shadow:none}
.f-prompt-input button:hover { filter:brightness(1.16)}
.f-prompt-input input[type=checkbox] { accent-color:var(--acc)}
.f-prompt-input section svg { color:var(--acc)}
.f-prompt-input>section>small { font:10.5px var(--mono)}
.f-prompt-input { border-color:var(--ln3); background:#0a0b0b}
.f-prompt-input:focus-within { border-color:var(--acc)}
.f-prompt-input form textarea:not([disabled]) { background:none; border:none; font-size:15px}
.f-prompt-input form section { border-top:1px solid var(--ln); padding-top:10px}
.f-prompt-input form section button:last-child { background:var(--acc); color:var(--ink); border-color:transparent; font-weight:600}
.f-prompt-input select { font:12px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-prompt-input,.f-prompt-input * { animation:none!important; transition:none!important}
}

`}</style>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!v.trim()) return;
          onSend?.(v, { mode, file });
          set("");
          sent(true);
          attach(null);
        }}
      >
        {file && (
          <button type="button" onClick={() => attach(null)}>
            <FileText />
            {file.name}
            <X />
          </button>
        )}
        <textarea
          rows={3}
          placeholder={placeholder}
          value={v}
          required
          onChange={(e) => {
            set(e.target.value);
            sent(false);
          }}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              e.currentTarget.form.requestSubmit();
            }
          }}
        />
        <section>
          <label title="Attach file">
            <Plus />
            <input
              type="file"
              aria-label="Attachment"
              onChange={(e) => {
                attach(e.target.files[0]);
                e.target.value = "";
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => pick(mode === "Chat" ? "Code" : "Chat")}
          >
            {mode === "Chat" ? <Sparkles /> : <CodeXml />}
            {mode}
            <ChevronDown />
          </button>
          <b />
          {done && <Check />}
          <button
            aria-label="Submit"
            disabled={!v.trim()}
            className="primaryAI"
          >
            <ArrowUp />
          </button>
        </section>
      </form>
    </div>
  );
}
