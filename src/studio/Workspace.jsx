import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Square,
  Orbit,
  Anvil,
  Layers3,
  BookOpen,
  Triangle,
  ScanLine,
} from "../icons.jsx";
import { Terrain, LiveDot } from "./system";
import "./workspace.css";
export default function Workspace({
  app,
  Page,
  preview = false,
  standalone = false,
  onSetup,
}) {
  const Icon = {
    orbit: Orbit,
    forge: Anvil,
    canvas: Layers3,
    atlas: BookOpen,
    prism: Triangle,
    trace: ScanLine,
  }[app.id];
  const [configured, connect] = useState(false),
    [groq, setGroq] = useState(false),
    [checking, checked] = useState(!preview);
  useEffect(() => {
    if (!preview)
      fetch("/api/model-status")
        .then((r) => r.json())
        .then((v) => {
          connect(v.ready === true);
          setGroq(!!v.groq);
          if (v.groq) setMode("model");
        })
        .catch(() => {})
        .finally(() => checked(false));
  }, []);
  const [mode, setMode] = useState("sample"),
    [busy, setBusy] = useState(false),
    [error, warn] = useState(""),
    [stream, write] = useState("");
  const ctrl = useRef();
  useEffect(() => {
    const handle = () =>
      warn(
        "Browser storage is full or unavailable. Download your work before leaving.",
      );
    window.addEventListener("tangerine-storage-full", handle);
    return () => window.removeEventListener("tangerine-storage-full", handle);
  }, []);
  useEffect(() => {
    return () => ctrl.current?.abort();
  }, []);
  const progress = useRef();
  useEffect(() => {
    if (progress.current)
      progress.current.scrollTop = progress.current.scrollHeight;
  }, [stream]);
  async function run(text, sample, finish) {
    if (busy) return;
    setBusy(true);
    warn("");
    write("");
    const controller = new AbortController();
    ctrl.current = controller;
    const signal = controller.signal;
    let output = "";
    try {
      if (mode === "sample") {
        const result = typeof sample === "function" ? sample() : sample;
        const size = Math.max(12, Math.ceil(result.length / 46));
        for (let i = 0; i < result.length; i += size) {
          const chunk = result.slice(i, i + size);
          await new Promise((r) => setTimeout(r, 18));
          signal.throwIfAborted();
          output += chunk;
          write(output);
        }
      } else {
        let reader;
        const res = await fetch(
          standalone ? "/api/assistant" : "/api/assistant/" + app.id,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
              typeof text === "string" ? { text } : { messages: text },
            ),
            signal,
          },
        );
        if (!res.ok) throw Error((await res.text()).slice(0, 180));
        reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        while (true) {
          const part = await reader.read();
          if (part.done) break;
          output += part.value;
          write(output);
        }
      }
      signal.throwIfAborted();
      if (!output.trim()) throw Error("No output was returned.");
      await finish(output.trim());
      return true;
    } catch (e) {
      if (!signal.aborted) warn(e.message);
    } finally {
      setBusy(false);
      write("");
    }
  }
  return (
    <div className={"studio " + app.id} style={{ "--tone": app.tone }}>
      <div className="studioBar">
        <b>
          <Icon />
          {app.title}
        </b>
        <span className="crumbs">/　{app.category}</span>
        <div className="spacer" />
        <div className="modelChoice">
          <LiveDot on={mode === "model" && !checking} />
          {mode === "sample"
            ? "Sample mode"
            : groq
              ? "GPT-OSS 120B"
              : "Live model"}
          <ChevronDown />
          <select
            aria-label="Response mode"
            disabled={busy || checking}
            value={mode}
            onChange={(e) =>
              e.target.value === "setup"
                ? standalone
                  ? warn(
                      "Set GROQ_API_KEY on the server, then restart. See README.md.",
                    )
                  : onSetup?.()
                : setMode(e.target.value)
            }
          >
            <option value="sample">Sample mode</option>

            {configured && (
              <option value="model">
                {groq ? "Groq · GPT-OSS 120B" : "Live model"}
              </option>
            )}
            {!configured && <option value="setup">Connect a model…</option>}
          </select>
        </div>
      </div>
      {error && (
        <div role="alert">
          {error}
          <button onClick={() => warn("")}>Dismiss</button>
        </div>
      )}
      <fieldset disabled={busy || checking}>
        <Page preview={preview} run={run} mode={mode} />
      </fieldset>
      {busy && (
        <div className="stream">
          <Terrain />
          <button onClick={() => ctrl.current.abort()}>
            <Square /> Stop
          </button>
          <small>
            {groq && mode === "model" ? "Groq · Generating" : "Generating"}
          </small>
          <div ref={progress} role="status">
            {stream || "Waiting for first token…"}
          </div>
        </div>
      )}
    </div>
  );
}
