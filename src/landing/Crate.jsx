import React, { useId, useMemo, useState } from "react";
import { ArrowRight, Bookmark } from "lucide-react";
import SegmentGlyph from "./SegmentGlyph.jsx";
import { useNearView, useReducedMotion } from "./hooks.js";
import "./crate.css";

// DOM order is reading order. silk-waves stays first: check.js saves it.
const PICKS = [
  "silk-waves",
  "photo-stack",
  "kanban-board",
  "prism-knot",
  "agent-console",
  "solar-flux",
  "signal-terrain",
  "expanding-gallery",
  "player-alias",
];
const NO_VALUES = {};
const BURST = [0, 72, 144, 216, 288];

function SaveButton({ entry, isSaved, save }) {
  const [burst, setBurst] = useState(false);
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      className="tl-crate-save"
      aria-pressed={isSaved}
      aria-label={(isSaved ? "Unsave " : "Save ") + entry.title}
      onClick={() => {
        setBurst(!isSaved && !reduced);
        save(entry);
      }}
    >
      <Bookmark
        className="tl-crate-mark"
        size={20}
        fill={isSaved ? "currentColor" : "none"}
        aria-hidden="true"
      />
      {burst && isSaved && !reduced && (
        <span
          className="tl-crate-burst"
          aria-hidden="true"
          onAnimationEnd={() => setBurst(false)}
        >
          {BURST.map((turn) => (
            <span key={turn} style={{ rotate: turn + "deg" }}>
              <SegmentGlyph size={12} filled className="tl-crate-pip" />
            </span>
          ))}
        </span>
      )}
    </button>
  );
}

function CrateItem({ entry, Preview, pathOf, isSaved, save }) {
  const [ref, near, visible] = useNearView();
  const titleId = useId();
  // Saving or scrolling must not re-render a running canvas.
  const preview = useMemo(
    () =>
      near ? <Preview key={entry.id} item={entry} values={NO_VALUES} /> : null,
    [near, entry, Preview],
  );
  return (
    <article
      ref={ref}
      className={"tl-crate-item tl-crate-" + entry.id}
      aria-labelledby={titleId}
      data-visible={visible}
    >
      <div className="tl-crate-view">
        {preview || (
          <span className="tl-crate-wait">
            <SegmentGlyph size={44} />
          </span>
        )}
      </div>
      <div className="caption tl-crate-caption">
        <h3 id={titleId}>
          <a href={pathOf(entry)}>{entry.title}</a>
        </h3>
        <small>{entry.cat}</small>
        <SaveButton entry={entry} isSaved={isSaved} save={save} />
      </div>
    </article>
  );
}

export default function Crate({ entries, Preview, pathOf, saved, save }) {
  const headingId = useId();
  const items = PICKS.map((id) => entries.find((e) => e.id === id)).filter(
    Boolean,
  );
  return (
    <section className="tl-crate" aria-labelledby={headingId}>
      <div className="tl-crate-head">
        <h2 id={headingId}>
          Fresh from the <em>crate.</em>
        </h2>
        <a className="tl-crate-all" href="/components">
          See all components
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="tl-crate-wall">
        {items.map((entry) => (
          <CrateItem
            key={entry.id}
            entry={entry}
            Preview={Preview}
            pathOf={pathOf}
            isSaved={saved.includes(entry.id)}
            save={save}
          />
        ))}
      </div>
    </section>
  );
}
