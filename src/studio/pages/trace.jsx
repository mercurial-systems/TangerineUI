import React, { useState } from "react";
import {
  ScanLine,
  Check,
  FileUp,
  Undo2,
  ArrowUpRight,
  Circle,
  FileCode2,
} from "../../icons.jsx";
import {
  Progress,
  Highlight,
  ImportText,
  CopyText,
  Save,
  clean,
  useStore,
} from "../shared";
const initial = `export function average(values) {
  var sum = 0

  for (let value of values) {
    sum += value
  }

  return sum / values.length
}`;
function checks(code) {
  const list = [];
  for (const [pattern, title, detail] of [
    [
      /\bvar /,
      "Prefer block scope",
      "Declare the accumulator with let to limit its scope.",
    ],
    [
      /\/ values\.length/,
      "Handle an empty array",
      "When the list is empty, division by zero returns NaN. Define a fallback or throw an error.",
    ],
    [
      /console\.log/,
      "Debug logging",
      "Remove development logging before release.",
    ],
    [
      /[^=]==[^=]/,
      "Implicit conversion",
      "Check whether strict equality better expresses the intended comparison.",
    ],
  ]) {
    let line = code.split("\n").findIndex((l) => pattern.test(l)) + 1;
    if (line) list.push({ title, detail, line });
  }
  return list;
}
export default function Trace({ preview, run, mode }) {
  const [doc, set] = useStore(
    "trace",
    { code: initial, findings: checks(initial) },
    preview,
  );
  const { code, findings, name = "average.js", reviewed = true } = doc;
  const [edit, show] = useState(false),
    [active, focus] = useState(null),
    [filter, choose] = useState("All"),
    [last, undo] = useState(null);
  const panel = React.useRef();
  const count = findings.length,
    open = findings.filter((f) => !f.done).length;
  const visible = findings.filter(
    (f) => filter === "All" || (filter === "Open" ? !f.done : f.done),
  );
  function locate(n, target) {
    show(false);
    focus(n);
    choose("All");
    requestAnimationFrame(() =>
      panel.current
        .querySelector("[" + target + '="' + n + '"]')
        ?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
    );
  }
  function replace(next) {
    undo(doc);
    set(next);
    choose("All");
    focus(null);
    show(false);
  }
  function review() {
    run(
      code
        .split("\n")
        .map((s, i) => i + 1 + " | " + s)
        .join("\n"),
      JSON.stringify(checks(code)),
      (result) => {
        let rows;
        try {
          rows = JSON.parse(clean(result));
        } catch {}
        if (
          !Array.isArray(rows) ||
          !rows.every(
            (x) =>
              x &&
              Number.isInteger(x.line) &&
              x.line >= 1 &&
              x.line <= code.split("\n").length &&
              typeof x.detail === "string" &&
              typeof x.title === "string",
          )
        )
          throw Error(
            "Expected findings with valid line numbers. Try another review.",
          );
        replace({
          name,
          code,
          reviewed: true,
          findings: rows.map(({ title, detail, line }) => ({
            title,
            detail,
            line,
          })),
        });
      },
    );
  }
  return (
    <div ref={panel} className="editorLayout">
      <div className="codePane">
        <div className="srow topLine">
          <FileCode2 />
          <b>{name}</b>
          <div className="spacer" />
          <ImportText
            label="Import code"
            onRead={(code, name) =>
              replace({ code, name, findings: [], reviewed: false })
            }
          >
            <FileUp />
          </ImportText>
          <button
            onClick={() => {
              show(!edit);
              focus(null);
            }}
          >
            {edit ? "View" : "Edit"}
          </button>
          <CopyText value={code} />
          <Save file={name} text={code} />
        </div>
        {edit ? (
          <textarea
            className="codeInput"
            aria-label="Review source"
            value={code}
            spellCheck={false}
            onChange={(e) => {
              if (reviewed) undo(doc);
              set({
                name,
                code: e.target.value,
                findings: [],
                reviewed: false,
              });
              choose("All");
            }}
          />
        ) : (
          <Highlight
            code={code}
            findings={findings}
            active={active}
            onLine={(n) => locate(n, "data-finding")}
          />
        )}
        <div className="inspection">
          <Progress v={!reviewed ? 0 : count ? (count - open) / count : 1} />
          <div className="srow">
            <span className="kicker">Review progress</span>
            <div className="spacer" />
            {last && (
              <button
                onClick={() => {
                  replace(last);
                  undo(null);
                }}
              >
                <Undo2 />
                Undo
              </button>
            )}
          </div>
          <div className="srow">
            <div
              className="dial"
              style={{
                "--part":
                  (!reviewed
                    ? 0
                    : count
                      ? (100 * (count - open)) / count
                      : 100) + "%",
              }}
            >
              <Check />
            </div>
            <div>
              <b>
                {!reviewed
                  ? "Ready to scan"
                  : open
                    ? open + " open"
                    : "Review complete"}
              </b>
              <small>
                {count - open} resolved · {code.split("\n").length} lines
              </small>
            </div>
            <div className="spacer" />
            <Save file="review.json" text={JSON.stringify(findings, null, 2)} />
          </div>
        </div>
      </div>
      <div className="agentPane">
        <div className="srow">
          <ScanLine />
          <b>Findings</b>
          <div className="spacer" />
          <small>{count} total</small>
        </div>
        <div className="srow">
          {["All", "Open", "Resolved"].map((x) => (
            <button
              key={x}
              aria-pressed={filter === x}
              onClick={() => choose(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="issues">
          {visible.map((f) => (
            <div
              className="finding"
              key={findings.indexOf(f)}
              data-finding={f.line}
              data-done={!!f.done}
              data-current={active === f.line}
            >
              <button
                className="jump"
                title="Show source line"
                onClick={() => locate(f.line, "data-line")}
              >
                L{f.line}
                <ArrowUpRight />
              </button>
              <b>{f.title}</b>
              <p>{f.detail}</p>
              <button
                aria-label={f.done ? "Reopen" : "Resolve"}
                aria-pressed={!!f.done}
                onClick={() =>
                  set({
                    ...doc,
                    findings: findings.map((x) =>
                      x === f ? { ...x, done: !x.done } : x,
                    ),
                  })
                }
              >
                {f.done ? <Check /> : <Circle />}
                {f.done ? "Resolved" : "Resolve"}
              </button>
            </div>
          ))}
          {!visible.length && (
            <div className="empty">
              <ScanLine />
              {!reviewed
                ? "Run a review to inspect this file."
                : count
                  ? "No matching findings."
                  : "No issues flagged in this review."}
            </div>
          )}
        </div>
        {mode === "sample" && (
          <small>Sample mode checks four JavaScript patterns.</small>
        )}
        <button className="solid" disabled={!code.trim()} onClick={review}>
          Review code
        </button>
      </div>
    </div>
  );
}
