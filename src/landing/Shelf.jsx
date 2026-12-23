import React, { useId, useMemo, useState } from "react";
import { ArrowUpRight } from "../icons.jsx";
import SegmentGlyph from "./SegmentGlyph";
import { useNearView } from "./hooks";
import "./shelf.css";

const GROUPS = [
  {
    cat: "AI",
    label: "AI components",
    href: "/ai",
    all: "All AI components",
    picks: [
      "voice-orb",
      "agent-handoff",
      "model-benchmark",
      "inference-budget",
      "tool-approval",
      "streaming-response",
    ],
  },
  {
    cat: "Blocks",
    label: "Blocks",
    href: "/blocks",
    all: "All blocks",
    picks: [
      "market-breadth",
      "agent-fleet",
      "region-monitor",
      "edition-drop",
      "revenue-overview",
      "field-journal",
    ],
  },
];

function describe(entry) {
  if (entry.note) return entry.note;
  const names = (entry.fields || []).map((field) => field.name);
  return names.length ? "Props: " + names.join(", ") + "." : "";
}

export default function Shelf({ entries = [], Preview, pathOf }) {
  const id = useId();
  const [active, setActive] = useState(0);
  // One remembered selection per group, so switching back restores it.
  const [chosen, setChosen] = useState({});
  const [slot, near, visible] = useNearView();

  const groups = useMemo(
    () =>
      GROUPS.map((group) => ({
        ...group,
        total: entries.filter((e) => e.cat === group.cat).length,
        items: group.picks
          .map((pick) => entries.find((e) => e.id === pick))
          .filter(Boolean),
      })),
    [entries],
  );

  const group = groups[active];
  const entry =
    group.items.find((e) => e.id === chosen[group.cat]) || group.items[0];

  return (
    <section className="tl-shelf" aria-labelledby={id + "-title"}>
      <svg
        className="tl-shelf-rind tl-shelf-rind-top"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="tl-shelf-outside"
          d="M0 0H1440V112C1080 -10 360 -10 0 112Z"
        />
        <path
          className="tl-shelf-peel"
          d="M0 112C360 -10 1080 -10 1440 112"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="tl-shelf-grid">
        <h2 className="tl-shelf-title" id={id + "-title"}>
          Bigger pieces, <span>same single file.</span>
        </h2>

        <div className="tl-shelf-switch" role="group" aria-label="Collection">
          {groups.map((g, i) => (
            <button
              key={g.cat}
              type="button"
              className="tl-shelf-tab"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <SegmentGlyph
                size={16}
                filled={i === active}
                className="tl-shelf-mark"
              />
              <span>{g.label}</span>{" "}
              <span className="tl-shelf-count">{g.total}</span>
            </button>
          ))}
        </div>

        <div
          className="tl-shelf-view"
          role="group"
          aria-label={entry ? entry.title + " live preview" : "Live preview"}
        >
          <div
            className="tl-shelf-slot"
            ref={slot}
            data-paused={visible ? undefined : ""}
          >
            {entry ? (
              <>
                <SegmentGlyph size={54} className="tl-shelf-waiting" />
                {near && (
                  <div className="tl-shelf-wipe" key={entry.id}>
                    <Preview key={entry.id} item={entry} values={{}} />
                  </div>
                )}
              </>
            ) : (
              <p className="tl-shelf-empty">
                None of these picks are in this build. Open the full list
                instead.
              </p>
            )}
          </div>
          {entry && (
            <div className="tl-shelf-meta">
              <a className="tl-shelf-link" href={pathOf(entry)}>
                <span>Open {entry.title}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <p className="tl-shelf-note">{describe(entry)}</p>
            </div>
          )}
        </div>

        <div className="tl-shelf-index">
          {entry && (
            <ol className="tl-shelf-list" aria-label={group.label}>
              {group.items.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="tl-shelf-row"
                    aria-pressed={item.id === entry.id}
                    onClick={() =>
                      setChosen((prev) => ({ ...prev, [group.cat]: item.id }))
                    }
                  >
                    <span className="tl-shelf-number" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="tl-shelf-name">{item.title}</span>
                    <SegmentGlyph
                      size={22}
                      filled={item.id === entry.id}
                      className="tl-shelf-mark"
                    />
                  </button>
                </li>
              ))}
            </ol>
          )}
          <a className="tl-shelf-link" href={group.href}>
            <span>{group.all}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <svg
        className="tl-shelf-rind tl-shelf-rind-bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="tl-shelf-outside"
          d="M0 120H1440V32C1240 132 620 150 0 6Z"
        />
        <path
          className="tl-shelf-peel"
          d="M0 6C620 150 1240 132 1440 32"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
