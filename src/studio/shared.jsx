import React, { useState, useEffect } from "react";
import { Copy, Check, Download } from "../icons.jsx";
export function useStore(id, initial, preview) {
  const key = "tangerine.v2." + id;
  const [v, set] = useState(() => {
    try {
      return preview
        ? initial
        : (JSON.parse(localStorage.getItem(key)) ?? initial);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    if (!preview)
      try {
        localStorage.setItem(key, JSON.stringify(v));
      } catch {
        window.dispatchEvent(new Event("tangerine-storage-full"));
      }
  }, [v]);
  return [v, set];
}
export function CopyText({ value }) {
  const [done, set] = useState(false);
  return (
    <button
      title="Copy"
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set(true);
        } catch {
          set("Copy failed");
        }
        setTimeout(() => set(false), 1200);
      }}
    >
      {typeof done === "string" ? done : done ? <Check /> : <Copy />}
    </button>
  );
}
export function Save({ text, file }) {
  return (
    <a
      download={file}
      title={"Download " + file}
      href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
    >
      <Download />
    </a>
  );
}
export const clean = (text) =>
  text
    .trim()
    .replace(/^\x60{3}[^\n]*\n/, "")
    .replace(/\n?\x60{3}$/, "")
    .trim();
export function Highlight({ code, findings = [], active, onLine }) {
  return (
    <div className="sourceLines">
      {code.split("\n").map((l, i) => (
        <div
          key={i}
          data-line={i + 1}
          className={active === i + 1 ? "located" : ""}
        >
          {findings.some((f) => !f.done && f.line === i + 1) ? (
            <button
              title={"Inspect line " + (i + 1)}
              onClick={() => onLine(i + 1)}
            >
              {i + 1}
            </button>
          ) : (
            <span>{i + 1}</span>
          )}
          <code>
            {l
              .split(
                /(\b(?:function|return|let|const|import|export|from|if|else|var|async|await|new|true|false|def|class)\b|"[^"]*"|'[^']*'|\d+|\/\/.*)/g,
              )
              .map((s, j) =>
                j % 2 ? (
                  <i
                    key={j}
                    style={{
                      color: /^["']/.test(s)
                        ? "#b7db91"
                        : /^\d/.test(s)
                          ? "#ffb791"
                          : s.startsWith("//")
                            ? "#778584"
                            : "#bc9cfe",
                    }}
                  >
                    {s}
                  </i>
                ) : (
                  s
                ),
              )}
          </code>
        </div>
      ))}
    </div>
  );
}
export function ImportText({ label, accept, max = 30000, onRead, children }) {
  const input = React.useRef();
  const [error, warn] = useState("");
  return (
    <>
      <button
        title={label}
        aria-label={label}
        type="button"
        onClick={() => input.current.click()}
      >
        {children}
      </button>
      <input
        type="file"
        hidden
        ref={input}
        accept={accept}
        onChange={async (e) => {
          const f = e.target.files[0];
          e.target.value = "";
          if (!f) return;
          try {
            if (f.size > max * 4) throw Error("Too large");
            const value = await f.text();
            if (!value.trim() || value.length > max || value.includes("\0"))
              throw Error("Invalid text");
            onRead(value, f.name);
            warn("");
          } catch {
            warn("Choose a text file with 1–" + max + " characters.");
          }
        }}
      />
      {error && (
        <span role="alert">
          {error}
          <button type="button" onClick={() => warn("")}>
            Dismiss
          </button>
        </span>
      )}
    </>
  );
}

export { Identicon, Tabs, Meter, Progress, Terrain } from "./system";
