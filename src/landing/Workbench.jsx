import React, { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import SegmentGlyph from "./SegmentGlyph.jsx";
import { useCopy, useNearView } from "./hooks.js";
import "./workbench.css";

const SPECIMENS = [
  {
    id: "silk-waves",
    controls: [
      { name: "color", kind: "color", fallback: "#2fe6a7" },
      { name: "speed", kind: "range", fallback: 1, min: 0, max: 3, step: 0.1 },
    ],
  },
  {
    id: "orbit-rings",
    controls: [{ name: "color", kind: "color", fallback: "#dabdff" }],
  },
  {
    id: "magnetic-button",
    controls: [
      { name: "label", kind: "text", fallback: "Explore", maxLength: 28 },
    ],
  },
];
const TABS = ["Usage", "Source"];
const HEX = /^#[0-9a-f]{6}$/i;
const DROPS = [0, 1, 2, 3, 4, 5];

function isValid(control, value) {
  if (control.kind === "color") return HEX.test(value);
  if (control.kind === "range")
    return typeof value === "number" && Number.isFinite(value);
  return typeof value === "string" && value.trim() !== "";
}

function defaultOf(entry, control) {
  const initial = entry.fields?.find((f) => f.name === control.name)?.initial;
  return isValid(control, initial) ? initial : control.fallback;
}

// The preview and the generated code both read this object, so they cannot
// disagree. Invalid input falls back to the component default.
function sanitize(entry, controls, edits) {
  return Object.fromEntries(
    controls.map((control) => {
      const raw = edits[control.name];
      const value = isValid(control, raw) ? raw : defaultOf(entry, control);
      return [
        control.name,
        control.kind === "range"
          ? Math.min(control.max, Math.max(control.min, value))
          : value,
      ];
    }),
  );
}

function usageOf(entry, values) {
  const props = Object.entries(values)
    .map(([name, value]) => ` ${name}={${JSON.stringify(value)}}`)
    .join("");
  const element = `<${entry.name}${props} />`;
  const body = entry.fields?.some((f) => f.name === "paused")
    ? `<div style={{ height: 400 }}>\n    ${element}\n  </div>`
    : element;
  return `import ${entry.name} from "./${entry.name}"\n\nexport default function Example() {\n  return ${body}\n}`;
}

// Every character lands in exactly one token, so the joined text is the snippet.
function tokenize(code) {
  const pattern =
    /("(?:[^"\\]|\\.)*")|\b(import|from|export|default|function|return)\b|(<\/?[A-Za-z]\w*|\/?>)|([A-Za-z]\w*)(?==)|\b(\d+(?:\.\d+)?)\b/g;
  const kinds = ["string", "keyword", "tag", "prop", "number"];
  const tokens = [];
  let end = 0;
  let prop = "";
  for (const match of code.matchAll(pattern)) {
    if (match.index > end) tokens.push({ text: code.slice(end, match.index) });
    const kind = kinds[match.slice(1).findIndex((group) => group != null)];
    if (kind === "prop") prop = match[0];
    else if (kind === "tag") prop = "";
    tokens.push({ text: match[0], kind, prop });
    end = match.index + match[0].length;
  }
  if (end < code.length) tokens.push({ text: code.slice(end) });
  return tokens;
}

function UsageCode({ code, lit }) {
  return (
    <code>
      {tokenize(code).map((token, index) => {
        if (!token.kind)
          return <React.Fragment key={index}>{token.text}</React.Fragment>;
        const on = lit && token.prop === lit.name;
        return (
          <span
            key={on ? `${index}-${lit.count}` : index}
            className={`tl-tok-${token.kind}${on ? " tl-tok-lit" : ""}`}
          >
            {token.text}
          </span>
        );
      })}
    </code>
  );
}

function ColorField({ id, control, raw, value, fallback, onChange }) {
  const invalid = !isValid(control, raw);
  return (
    <div className="tl-bench-field">
      <label htmlFor={id}>Color</label>
      <div className="tl-bench-color">
        <input
          type="color"
          aria-label="Color picker"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          id={id}
          type="text"
          value={raw}
          maxLength={7}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "-hint" : undefined}
          onChange={(e) => onChange(e.target.value.trim())}
        />
      </div>
      {invalid && (
        <small id={id + "-hint"}>Needs six hex digits. Using {fallback}.</small>
      )}
    </div>
  );
}

function RangeField({ id, control, value, onChange }) {
  return (
    <div className="tl-bench-field tl-bench-field-wide">
      <label htmlFor={id}>
        Speed <span className="tl-bench-value">{value}</span>
      </label>
      <input
        id={id}
        type="range"
        min={control.min}
        max={control.max}
        step={control.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function TextField({ id, control, raw, fallback, onChange }) {
  const invalid = !isValid(control, raw);
  return (
    <div className="tl-bench-field tl-bench-field-wide">
      <label htmlFor={id}>Label</label>
      <input
        id={id}
        type="text"
        value={raw}
        maxLength={control.maxLength}
        autoComplete="off"
        aria-describedby={invalid ? id + "-hint" : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {invalid && <small id={id + "-hint"}>Blank. Using “{fallback}”.</small>}
    </div>
  );
}

const FIELDS = { color: ColorField, range: RangeField, text: TextField };

function CopyButton({ label, status, onClick, large = false }) {
  const copied = status === "copied";
  return (
    <button
      type="button"
      className={"tl-bench-copy" + (large ? " tl-bench-copy-large" : "")}
      data-copied={copied}
      onClick={onClick}
    >
      <span className="tl-bench-burst">
        <SegmentGlyph size={large ? 24 : 18} filled={copied} />
        {copied &&
          DROPS.map((drop) => (
            <i key={drop} aria-hidden="true" style={{ "--tl-drop": drop }} />
          ))}
      </span>
      {/* Both labels share one grid cell, so the button never changes width. */}
      <span className="tl-bench-swap">
        <span data-on={!copied}>{label}</span>
        <span data-on={copied}>Copied</span>
      </span>
    </button>
  );
}

export default function Workbench({ entries = [], Preview, pathOf }) {
  const uid = useId();
  const [ref, near, visible] = useNearView();
  const [active, setActive] = useState(SPECIMENS[0].id);
  const [edits, setEdits] = useState({});
  const [tab, setTab] = useState(0);
  const [lit, setLit] = useState(null);
  const [clicks, setClicks] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [sourceStatus, copySource] = useCopy();
  const [usageStatus, copyUsage] = useCopy();
  const tabRefs = useRef([]);
  const changes = useRef(0);

  useEffect(() => {
    if (!lit) return;
    const timer = setTimeout(() => setLit(null), 700);
    return () => clearTimeout(timer);
  }, [lit]);

  useEffect(() => {
    if (!clicks) return;
    const timer = setTimeout(() => setClicks(0), 1400);
    return () => clearTimeout(timer);
  }, [clicks]);

  // The advice outlives the hook's short status, leaving time to act on it.
  useEffect(() => {
    if (sourceStatus === "failed" || usageStatus === "failed") setBlocked(true);
    else if (sourceStatus === "copied" || usageStatus === "copied")
      setBlocked(false);
  }, [sourceStatus, usageStatus]);

  const specimens = SPECIMENS.flatMap((specimen) => {
    const entry = entries.find((e) => e.id === specimen.id);
    return entry ? [{ ...specimen, entry }] : [];
  });
  const current = specimens.find((s) => s.id === active) ?? specimens[0];
  if (!current) return null;

  const { entry, controls } = current;
  const currentEdits = edits[entry.id] ?? {};
  const values = sanitize(entry, controls, currentEdits);
  const usage = usageOf(entry, values);
  const fillsStage = entry.fields?.some((f) => f.name === "paused");
  const previewValues = entry.fields?.some((f) => f.name === "onClick")
    ? { ...values, onClick: () => setClicks((n) => n + 1) }
    : values;

  function change(name, value) {
    const next = { ...currentEdits, [name]: value };
    setEdits({ ...edits, [entry.id]: next });
    if (sanitize(entry, controls, next)[name] !== values[name])
      setLit({ name, count: ++changes.current });
  }

  function choose(id) {
    setActive(id);
    setLit(null);
    setClicks(0);
    setBlocked(false);
  }

  function reset() {
    setEdits({ ...edits, [entry.id]: {} });
    setLit(null);
  }

  function onTabKey(e) {
    const last = TABS.length - 1;
    const next = {
      ArrowRight: tab === last ? 0 : tab + 1,
      ArrowLeft: tab === 0 ? last : tab - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next == null) return;
    e.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  }

  const message = blocked
    ? "Clipboard is unavailable. Select the code and copy it manually."
    : sourceStatus === "copied"
      ? "Source copied."
      : usageStatus === "copied"
        ? "Usage copied."
        : "";

  return (
    <section className="tl-bench" aria-labelledby={uid + "title"}>
      <div className="tl-bench-head">
        <div>
          <h2 id={uid + "title"}>
            Touch&nbsp;it. Tune&nbsp;it. <em>Take it.</em>
          </h2>
          <p>Every control rewrites the code. Copy JSX takes the whole file.</p>
        </div>
        <div
          className="tl-bench-specimens"
          role="group"
          aria-label="Component on the bench"
        >
          {specimens.map((s) => (
            <button
              type="button"
              key={s.id}
              aria-pressed={s === current}
              onClick={() => choose(s.id)}
            >
              <SegmentGlyph size={20} filled={s === current} />
              {s.entry.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className="tl-bench-surface"
        ref={ref}
        style={{
          "--tl-clip-side": `url("#${uid}side")`,
          "--tl-clip-down": `url("#${uid}down")`,
        }}
      >
        <svg className="tl-bench-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={uid + "side"} clipPathUnits="objectBoundingBox">
              <path d="M0 0H.88Q1.12 .5 .88 1H0Z" />
            </clipPath>
            <clipPath id={uid + "down"} clipPathUnits="objectBoundingBox">
              <path d="M0 0H1V.9Q.5 1.1 0 .9Z" />
            </clipPath>
          </defs>
        </svg>

        <div
          className="tl-bench-live"
          data-fill={!!fillsStage}
          data-paused={!visible}
        >
          {near ? (
            <Preview key={entry.id} item={entry} values={previewValues} />
          ) : (
            <div className="tl-bench-wait">
              <SegmentGlyph size={44} />
            </div>
          )}
        </div>
        <svg
          className="tl-bench-seam tl-bench-seam-side"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M88 0Q112 50 88 100" />
        </svg>
        <svg
          className="tl-bench-seam tl-bench-seam-down"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M0 90Q50 110 100 90" />
        </svg>

        <div
          className="tl-bench-controls"
          role="group"
          aria-label={entry.title + " props"}
        >
          <div className="tl-bench-fields">
            {controls.map((control) => {
              const Field = FIELDS[control.kind];
              return (
                <Field
                  key={entry.id + control.name}
                  id={`${uid}${entry.id}-${control.name}`}
                  control={control}
                  raw={currentEdits[control.name] ?? values[control.name]}
                  value={values[control.name]}
                  fallback={defaultOf(entry, control)}
                  onChange={(value) => change(control.name, value)}
                />
              );
            })}
          </div>
          <div className="tl-bench-tools">
            <button type="button" onClick={reset}>
              <RotateCcw size={16} aria-hidden="true" />
              Reset
            </button>
            <a href={pathOf(entry)}>
              Open {entry.title}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <output>{clicks > 0 ? "onClick fired" : ""}</output>
          </div>
        </div>

        <div className="tl-bench-source">
          <div className="tl-bench-bar">
            <div
              className="tl-bench-tabs"
              role="tablist"
              aria-label={entry.title + " code"}
              onKeyDown={onTabKey}
            >
              {TABS.map((name, index) => (
                <button
                  type="button"
                  role="tab"
                  key={name}
                  id={`${uid}tab${index}`}
                  aria-controls={`${uid}panel${index}`}
                  aria-selected={tab === index}
                  tabIndex={tab === index ? 0 : -1}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  onClick={() => setTab(index)}
                >
                  {name}
                </button>
              ))}
            </div>
            {entry.source.includes("lucide-react") && (
              <span className="tl-bench-needs">Needs lucide-react</span>
            )}
          </div>
          <div
            className="tl-bench-panel"
            role="tabpanel"
            id={uid + "panel0"}
            aria-labelledby={uid + "tab0"}
            hidden={tab !== 0}
          >
            <pre
              key={entry.id}
              tabIndex={0}
              role="group"
              aria-label={entry.name + " usage"}
            >
              <UsageCode code={usage} lit={lit} />
            </pre>
          </div>
          <div
            className="tl-bench-panel"
            role="tabpanel"
            id={uid + "panel1"}
            aria-labelledby={uid + "tab1"}
            hidden={tab !== 1}
          >
            <pre
              key={entry.id}
              tabIndex={0}
              role="group"
              aria-label={entry.name + ".jsx source"}
            >
              {entry.source}
            </pre>
          </div>
        </div>

        <div className="tl-bench-actions">
          <div
            className="tl-bench-status"
            role="status"
            data-blocked={blocked}
          >
            {message}
          </div>
          <CopyButton
            large
            label="Copy JSX"
            status={sourceStatus}
            onClick={() => copySource(entry.source)}
          />
          <CopyButton
            label="Copy usage"
            status={usageStatus}
            onClick={() => copyUsage(usage)}
          />
        </div>
      </div>
    </section>
  );
}
