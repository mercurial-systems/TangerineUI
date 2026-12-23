import React, { useState } from "react";
import {
  Terminal,
  GitBranch,
  Check,
  Undo2,
  FileCode2,
  ArrowUp,
  GitPullRequest,
  FolderOpen,
  FileUp,
  RotateCcw,
} from "../../icons.jsx";
import {
  Tabs,
  useStore,
  ImportText,
  CopyText,
  Save,
  Highlight,
  clean,
} from "../shared";
const original = `import { useState } from "react"

export function useCounter() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  return { count, increment }
}`;
const revised = original
  .replace("useCounter()", "useCounter(initial = 0)")
  .replace("useState(0)", "useState(initial)")
  .replace("count + 1", "current => current + 1")
  .replace(
    "  return { count, increment }",
    "  const reset = () => setCount(initial)\n\n  return { count, increment, reset }",
  );
function diff(a, b) {
  const before = a.split("\n"),
    after = b.split("\n");
  let x = 0,
    y = 0,
    rows = [];
  while (x < before.length || y < after.length) {
    if (x < before.length && before[x] === after[y]) {
      rows.push([" ", before[x++]]);
      y++;
      continue;
    }
    let next = -1,
      prev = -1;
    for (let i = 0; i < 80; i++) {
      if (next < 0 && x < before.length && after[y + i] === before[x])
        next = y + i;
      if (prev < 0 && y < after.length && before[x + i] === after[y])
        prev = x + i;
      if (next !== -1 || prev !== -1) break;
    }
    if (
      y < after.length &&
      (x >= before.length ||
        (next !== -1 && (prev === -1 || next - y <= prev - x)))
    )
      rows.push(["+", after[y++]]);
    else rows.push(["-", before[x++]]);
  }
  let left = 0,
    right = 0;
  return rows.map(([op, line]) => [
    op,
    line,
    op === "+" ? "" : ++left,
    op === "-" ? "" : ++right,
  ]);
}
export default function Forge({ run, preview, mode }) {
  const [doc, save] = useStore(
    "forge",
    { name: "useCounter.ts", source: original, patch: revised },
    preview,
  );
  const [tab, show] = useState(doc.patch ? "Changes" : "Editor"),
    [q, type] = useState(""),
    [previous, undo] = useState(null);
  const { name, source, patch } = doc,
    rows = React.useMemo(() => diff(source, patch || source), [source, patch]);
  const plus = rows.filter((r) => r[0] === "+").length,
    minus = rows.filter((r) => r[0] === "-").length;
  const [notice, notify] = useState("");
  function change(next, tab) {
    undo(doc);
    save(next);
    show(tab);
    notify("");
  }

  const apply = () => {
    undo(doc);
    save({ ...doc, source: patch, patch: "" });
    show("Source");
  };
  function request(e) {
    e.preventDefault();
    run(
      "Change request: " + q + "\nFile " + name + "\n" + source,
      () => {
        if (source === original && /reset|counter|initial/i.test(q))
          return revised;
        if (/block|modern/i.test(q))
          return source.replace(/^(\s*)var\s+/gm, "$1let ");
        if (/const/i.test(q))
          return source.replace(/^(\s*)var\s+/gm, "$1const ");
        if (/trim|whitespace/i.test(q))
          return source
            .split("\n")
            .map((l) => l.trimEnd())
            .join("\n");
        if (/^comment /i.test(q))
          return "// " + q.slice(8).split("\n")[0] + "\n" + source;
        throw Error(
          "Sample mode supports Add reset on the starter, Trim whitespace, Block scope, or Comment followed by text. Connect a model for other edits.",
        );
      },
      (result) => {
        const next = clean(result);
        if (!next || next === source) {
          notify("No changes produced. Try another request.");
          return;
        }
        undo(doc);
        notify("");
        save({ ...doc, patch: next, request: q });
        show("Changes");
        type("");
      },
    );
  }
  return (
    <div className="editorLayout">
      <div className="codePane">
        <div className="srow topLine">
          <FileCode2 />
          <b>{name}</b>
          <div className="spacer" />
          <ImportText
            label="Import source"
            onRead={(source, name) =>
              change({ source, name, patch: "" }, "Editor")
            }
          >
            <FileUp />
          </ImportText>
          <CopyText value={source} />
          <Save text={source} file={name} />
        </div>
        <div className="srow tabs">
          <Tabs
            items={["Source", "Editor", "Changes"].map((x) => [x, x])}
            value={tab}
            onChange={show}
          />
          <div className="spacer" />
          {patch && (
            <>
              <em>+{rows.filter((x) => x[0] === "+").length}</em>
              <em>−{rows.filter((x) => x[0] === "-").length}</em>
            </>
          )}
        </div>
        {tab === "Editor" ? (
          <textarea
            aria-label="Edit source"
            className="codeInput"
            spellCheck="false"
            value={source}
            onChange={(e) =>
              change({ ...doc, source: e.target.value, patch: "" }, "Editor")
            }
          />
        ) : tab === "Changes" && patch ? (
          <div className="sourceLines">
            {rows.map(([op, line, left, right], i) => (
              <div
                key={i}
                className={op === "+" ? "add" : op === "-" ? "remove" : ""}
              >
                <span>{left}</span>
                <span>{right}</span>
                <em>{op}</em>
                <code>{line}</code>
              </div>
            ))}
          </div>
        ) : tab === "Changes" ? (
          <div className="empty">
            <GitPullRequest />
            No pending changes.
            <button onClick={() => show("Source")}>View source</button>
          </div>
        ) : (
          <Highlight code={source} />
        )}
        <div className="srow status">
          <GitBranch /> local <div className="spacer" />
          {source.split("\n").length} lines　 UTF-8
        </div>
      </div>
      <div className="agentPane">
        <div className="srow">
          <Terminal /> <b>Code agent</b>
          <div className="spacer" />
          <span className="pill">{patch ? "Review" : "Ready"}</span>
        </div>
        <div className="request">
          {source === original && patch === revised
            ? "Add a reset function and support an initial value."
            : patch
              ? doc.request || "Review proposed edit"
              : "Describe a change to your file."}
        </div>
        <small>
          <Check />{" "}
          {patch ? "Patch ready for review" : "Ready for instructions"}
        </small>
        {patch && (
          <div className="patch">
            <div className="srow">
              <span className="kicker">Proposed diff</span>
              <div className="spacer" />
              <em>+{plus}</em>
              <em>−{minus}</em>
            </div>
            <div
              className="diffMeter"
              style={{
                "--ratio": (100 * plus) / Math.max(1, plus + minus) + "%",
              }}
            />
            <b>
              <FileCode2 /> {name}
            </b>
            <div className="srow">
              <button
                onClick={() => {
                  undo(doc);
                  save({ ...doc, patch: "" });
                  show("Source");
                }}
              >
                Discard
              </button>
              <button className="solid" onClick={apply}>
                <Check />
                Apply
              </button>
            </div>
          </div>
        )}
        {notice && <small role="status">{notice}</small>}
        {previous && (
          <button
            onClick={() => {
              save(previous);
              undo(null);
              show(previous.patch ? "Changes" : "Source");
              notify("");
            }}
          >
            <Undo2 />
            Undo edit
          </button>
        )}
        <div className="spacer" />
        {mode === "sample" && (
          <div className="actions">
            <small>Sample edits</small>
            {[
              ...(source === original ? ["Add reset"] : []),
              "Trim whitespace",
              "Block scope",
              "Comment ",
            ].map((x) => (
              <button key={x} onClick={() => type(x)}>
                {x}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={request}>
          <textarea
            placeholder="Ask for a change…"
            required
            value={q}
            onChange={(e) => type(e.target.value)}
          />
          <div className="srow">
            <button
              type="button"
              title="Restore sample"
              onClick={() => {
                undo(doc);
                save({
                  name: "useCounter.ts",
                  source: original,
                  patch: revised,
                });
                show("Changes");
              }}
            >
              <RotateCcw />
            </button>
            <div className="spacer" />
            <button
              disabled={!q.trim() || !source.trim()}
              className="send"
              aria-label="Generate patch"
            >
              <ArrowUp />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
