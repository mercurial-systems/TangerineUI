import React, { useState } from "react";
import {
  BookOpen,
  FileText,
  Plus,
  ArrowUp,
  Trash2,
  Quote,
  PenLine,
  FileUp,
  Undo2,
  Search,
} from "../../icons.jsx";
import { Identicon, useStore, Save, CopyText, ImportText } from "../shared";
const seed = [
  [
    "User interviews",
    "Eight of twelve designers said they switch tools to collect references. Six asked for an offline mode.",
  ],
  [
    "Product metrics",
    "The median time to a first saved reference was 4 minutes. Returning users spent 40% less time gathering references.",
  ],
  [
    "Field notes",
    "Offline access mattered most during travel. Participants preferred a shared reference library.",
  ],
];
const initial = "How do designers collect references?";
const response =
  "Eight of twelve designers switch tools to collect references [1]. Participants preferred a shared library [3]. Returning users spent 40% less time gathering references [2].";
export default function Atlas({ preview, run, mode }) {
  const [notes, set] = useStore("atlas", seed, preview);
  const [record, store] = useStore(
    "atlas-result",
    { question: initial, answer: response, snapshot: JSON.stringify(seed) },
    preview,
  );
  const [q, type] = useState(record.question),
    [active, open] = useState(0),
    [draft, edit] = useState(null),
    [previous, undo] = useState(null),
    [filter, search] = useState("");
  const ref = React.useRef();
  const snapshot = JSON.stringify(notes);
  const answer =
    record.question === q && record.snapshot === snapshot ? record.answer : "";
  function select(i) {
    open(i);
    edit(null);
    requestAnimationFrame(() =>
      ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
    );
  }
  function change(list, i) {
    undo({ notes, active });
    set(list);
    open(i);
    edit(null);
    search("");
  }
  function ask(e) {
    e.preventDefault();
    const keys = [
      ...new Set(
        (q.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
          .filter(
            (k) =>
              k.length > 1 &&
              ![
                "what",
                "where",
                "how",
                "does",
                "which",
                "are",
                "was",
                "did",
                "the",
                "from",
                "who",
                "when",
                "why",
                "do",
                "is",
                "to",
                "of",
                "on",
                "and",
                "in",
                "for",
                "about",
              ].includes(k),
          )
          .map((k) => k.slice(0, 6)),
      ),
    ];
    const passages = notes
      .flatMap(([name, body], i) =>
        (body.match(/[^.!?\n]+[.!?]?/g) || []).flatMap((sentence) =>
          (sentence.match(/[\s\S]{1,1200}/g) || []).map((t) => ({
            i,
            name,
            t: t.trim(),
            score: keys.reduce(
              (s, k) =>
                s +
                (t.toLowerCase().includes(k) ? 3 : 0) +
                (name.toLowerCase().includes(k) ? 1 : 0),
              0,
            ),
          })),
        ),
      )
      .sort((a, b) => b.score - a.score);
    const hits = passages.filter((x) => x.score > 0).slice(0, 5);
    const sample =
      hits.map((x) => x.t + " [" + (x.i + 1) + "]").join("\n\n") ||
      "No matching passages. Try words that appear in your sources.";
    const context = passages
      .slice(0, 16)
      .map((x) => "[" + (x.i + 1) + "] " + x.name + " — " + x.t)
      .join("\n");
    run(q + "\nSource passages\n" + context, sample, (result) => {
      result = result.replace(
        /[【［\[]\s*(?:sources?\s*:?\s*)?(\d+(?:\s*,\s*\d+)*)\s*[】］\]]/gi,
        (_, refs) =>
          refs
            .split(/\s*,\s*/)
            .map((n) => "[" + Number(n) + "]")
            .join(" "),
      );
      if (
        [...result.matchAll(/\[(\d+)\]/g)].some(
          (m) => !passages.slice(0, 16).some((x) => x.i + 1 === Number(m[1])),
        )
      )
        throw Error("The answer cites a missing source. Try again.");
      store({
        question: q,
        answer: result,
        sample: mode === "sample",
        snapshot,
      });
      const citation = result.match(/\[(\d+)\]/);
      if (citation) open(Number(citation[1]) - 1);
      else if (hits.length) open(hits[0].i);
    });
  }
  const shown = notes
    .map(([name, t], i) => ({ name, t, i }))
    .filter((n) => (n.name + n.t).toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className="notebook">
      <div className="shelf">
        <div className="srow">
          <BookOpen />
          <b>Sources</b>
          <span className="pill">{notes.length}</span>
          <div className="spacer" />
          <button
            aria-label="Source"
            title="Add source"
            onClick={() => edit({ name: "", body: "", i: notes.length })}
          >
            <Plus />
          </button>
        </div>
        <label className="srow">
          <Search />
          <input
            value={filter}
            onChange={(e) => search(e.target.value)}
            placeholder="Find a source"
          />
        </label>
        <div className="shelfList">
          {shown.map(({ name, t, i }) => (
            <button
              key={i}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              <Identicon address={name || "Source"} size={28} />
              <span>
                {name}
                <small>{t.trim().split(/\s+/).length} words</small>
              </span>
              <small>{i + 1}</small>
            </button>
          ))}
        </div>
        {!shown.length && (
          <small>{notes.length ? "No matches" : "Add your first source"}</small>
        )}
        {previous && (
          <button
            onClick={() => {
              set(previous.notes);
              open(previous.active);
              undo(null);
              edit(null);
              search("");
            }}
          >
            <Undo2 />
            Undo source change
          </button>
        )}
      </div>
      <div className="research">
        {draft ? (
          <form
            className="sourceForm"
            onSubmit={(e) => {
              e.preventDefault();
              const next = [...notes];
              next[draft.i] = [draft.name.trim(), draft.body.trim()];
              change(next, draft.i);
            }}
          >
            <div className="srow">
              <b>{draft.i === notes.length ? "Add source" : "Edit source"}</b>
              <div className="spacer" />
              <ImportText
                label="Import text"
                max={24000}
                accept=".txt,.md"
                onRead={(body, name) =>
                  edit({ ...draft, name: name.slice(0, 90), body })
                }
              >
                <FileUp />
                Import
              </ImportText>
            </div>
            <input
              name="title"
              autoFocus
              maxLength={90}
              value={draft.name}
              onChange={(e) => edit({ ...draft, name: e.target.value })}
              required
              placeholder="Title"
            />
            <textarea
              name="body"
              rows={8}
              maxLength={24000}
              value={draft.body}
              onChange={(e) => edit({ ...draft, body: e.target.value })}
              required
              placeholder="Paste source material"
            />
            <div className="srow">
              <button type="button" onClick={() => edit(null)}>
                Cancel
              </button>
              <div className="spacer" />
              <button
                className="solid"
                disabled={!draft.name.trim() || !draft.body.trim()}
              >
                Save source
              </button>
            </div>
          </form>
        ) : (
          <>
            <span className="kicker">Private notebook</span>
            <h3>
              Ask your <em>sources</em>
            </h3>
            <form className="srow question" onSubmit={ask}>
              <input
                aria-label="Question"
                required
                value={q}
                onChange={(e) => type(e.target.value)}
                placeholder="Ask a question…"
              />
              <button
                disabled={!notes.length || !q.trim()}
                aria-label="Ask"
                className="send"
              >
                <ArrowUp />
              </button>
            </form>
            {answer ? (
              <div className="result">
                <div className="srow">
                  <span className="kicker">
                    {record.answer === response
                      ? "Research summary"
                      : record.sample
                        ? "Matching passages"
                        : "Answer"}
                  </span>
                  <div className="spacer" />
                  <CopyText value={answer} />
                  <Save
                    file="answer.md"
                    text={
                      answer +
                      "\n\n" +
                      notes
                        .map(([name], i) => "[" + (i + 1) + "] " + name)
                        .join("\n")
                    }
                  />
                </div>
                <p>
                  {answer.split(/(\[\d+\])/).map((s, i) =>
                    /^\[\d+\]$/.test(s) ? (
                      <button
                        key={i}
                        title={notes[Number(s.slice(1, -1)) - 1]?.[0]}
                        onClick={() => select(Number(s.slice(1, -1)) - 1)}
                      >
                        {s}
                      </button>
                    ) : (
                      s
                    ),
                  )}
                </p>
              </div>
            ) : (
              <small>
                {mode === "sample"
                  ? "Search your notes for matching passages."
                  : "Ask a question to generate a cited answer."}
              </small>
            )}
            {notes[active] && (
              <div ref={ref} className="quote" key={active}>
                <div className="srow">
                  <Quote />
                  <b>
                    {active + 1} · {notes[active][0]}
                  </b>
                  <div className="spacer" />
                  <button
                    title="Edit source"
                    onClick={() =>
                      edit({
                        i: active,
                        name: notes[active][0],
                        body: notes[active][1],
                      })
                    }
                  >
                    <PenLine />
                  </button>
                  <button
                    title="Remove source"
                    onClick={() =>
                      change(
                        notes.filter((_, i) => i !== active),
                        0,
                      )
                    }
                  >
                    <Trash2 />
                  </button>
                </div>
                <div>{notes[active][1]}</div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
