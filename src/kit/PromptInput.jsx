"use client";
import React, { useState } from "react";
import {
  FileText,
  X,
  Plus,
  Sparkles,
  CodeXml,
  ChevronDown,
  Check,
  ArrowUp,
} from "lucide-react";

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
.f-prompt-input .primaryAI svg { color:#19111e; stroke-width:2.6}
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
