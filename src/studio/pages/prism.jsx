import React from "react";
import { Play, Check, Split, Bookmark, Trash2, RotateCcw } from "../../icons.jsx";
import { Identicon, CopyText, useStore, Save } from "../shared";
const seed = {
  prompt: "Introduce a new camera for street photographers.",
  styles: ["Minimal, sensory and direct", "Conversational, story driven"],
  output: [
    "Small body. Wide lens.\n\nFor light that lasts a second. Meet the everyday camera that disappears in your hand.",
    "The bus door opens. A shadow cuts across the pavement. You have half a second.\n\nYour camera should be ready before you are.",
  ],
};
function sample(prompt, style) {
  const subject = prompt
    .replace(/^(introduce|announce|describe|write about)\s+/i, "")
    .replace(/[.!?]+$/, "");
  if (prompt === seed.prompt && seed.styles.includes(style))
    return seed.output[seed.styles.indexOf(style)];
  if (/story|convers|narrat|friendly/i.test(style))
    return (
      "Picture the moment you first needed " +
      subject +
      ".\n\nWhat if the next time felt a little easier? That’s where our story starts."
    );
  if (/list|bullet|steps/i.test(style))
    return (
      "• Meet " + subject + ".\n• See it in action.\n• Try it for yourself."
    );
  if (/question/i.test(style)) return "What could you do with " + subject + "?";
  return "Meet " + subject + ".\n\nReady when you are.";
}
export default function Prism({ preview, run, mode }) {
  const [state, set] = useStore("prism-lab", seed, preview);
  const [legacy] = useStore("prism", null, preview);
  const [library, save] = useStore(
    "prism-saved",
    legacy ? [legacy] : [],
    preview,
  );
  const { prompt, styles, output } = state;
  const change = (key, index, value) =>
    set({
      ...state,
      [key]: state[key].map((x, i) => (i === index ? value : x)),
      output: output.map((x, i) => (i === index ? "" : x)),
    });
  const valid = prompt.trim() && styles.every((s) => s.trim());
  async function generate(ids) {
    for (const i of ids) {
      const ok = await run(
        styles[i] + "\n" + prompt,
        () => sample(prompt, styles[i]),
        (r) =>
          set((old) => ({
            ...old,
            output: old.output.map((t, j) =>
              i === j ? r.replace(/\*\*([^*]+)\*\*/g, "$1") : t,
            ),
          })),
      );
      if (!ok) break;
    }
  }
  return (
    <div className="lab">
      <div className="srow">
        <Split />
        <b>Prompt comparison</b>
        <div className="spacer" />
        <button
          className="solid"
          disabled={!valid}
          onClick={() => generate([0, 1])}
        >
          <Play />
          Run both
        </button>
      </div>
      <div className="brief">
        <div className="srow">
          <span className="kicker">Shared prompt</span>
          <div className="spacer" />
          <button title="Reset example" onClick={() => set(seed)}>
            <RotateCcw />
          </button>
        </div>
        <textarea
          rows="2"
          value={prompt}
          aria-label="Shared prompt"
          placeholder="Describe the task…"
          onChange={(e) =>
            set({ ...state, prompt: e.target.value, output: ["", ""] })
          }
        />
      </div>
      <div className="variants">
        {output.map((t, i) => {
          const letter = i ? "B" : "A",
            index = library.findIndex(
              (x) =>
                x.text === t &&
                x.prompt === prompt &&
                x.style === styles[i] &&
                (x.variant === undefined || x.variant === letter),
            );
          const words = t.trim() ? t.trim().split(/\s+/).length : 0;
          return (
            <div key={i} data-selected={index >= 0}>
              <div className="srow">
                <Identicon address={"Variant" + letter} size={28} />
                <strong>Variant {letter}</strong>
                <div className="spacer" />
                <button
                  disabled={!prompt.trim() || !styles[i].trim()}
                  onClick={() => generate([i])}
                >
                  <Play />
                  Run {letter}
                </button>
              </div>
              <input
                aria-label={"Instructions " + letter}
                placeholder="Style instructions…"
                value={styles[i]}
                onChange={(e) => change("styles", i, e.target.value)}
              />
              {t ? (
                <p>{t}</p>
              ) : (
                <div className="empty">
                  Run {letter} to generate a new answer.
                </div>
              )}
              <div className="srow">
                {t && <CopyText value={t} />}
                <small>
                  {words} words · {t.length} chars
                </small>
                <div className="spacer" />
                <button
                  disabled={!t}
                  aria-pressed={index >= 0}
                  onClick={() =>
                    save(
                      index >= 0
                        ? library.filter((_, j) => j !== index)
                        : [
                            {
                              text: t,
                              style: styles[i],
                              prompt,
                              variant: letter,
                              state,
                            },
                            ...library,
                          ],
                    )
                  }
                >
                  {index >= 0 ? (
                    <>
                      <Check />
                      Selected
                    </>
                  ) : (
                    <>
                      <Bookmark />
                      Choose
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {mode === "sample" && (
        <small>
          Sample styles include minimal, story, bullet list and question.
        </small>
      )}
      <details>
        <summary>Saved results · {library.length}</summary>
        {!library.length && <small>Choose a response to save it here.</small>}
        {library.map((x, i) => (
          <div className="saved" key={i}>
            <div className="srow">
              <b>
                {x.variant} · {x.style}
              </b>
              <div className="spacer" />
              <CopyText value={x.text} />
              <Save
                file="result.md"
                text={[x.prompt, x.style, x.text].join("\n\n")}
              />
              {x.state && (
                <button title="Restore comparison" onClick={() => set(x.state)}>
                  <RotateCcw />
                </button>
              )}
              <button
                title="Remove saved result"
                onClick={() => save(library.filter((_, j) => i !== j))}
              >
                <Trash2 />
              </button>
            </div>
            <small>{x.prompt}</small>
            <p>{x.text}</p>
          </div>
        ))}
      </details>
    </div>
  );
}
