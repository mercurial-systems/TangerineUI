import React, { Suspense, lazy, useCallback, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "../icons.jsx";
import { SEGMENTS } from "./segments.js";
import SegmentGlyph from "./SegmentGlyph.jsx";
import { useNearView, useReducedMotion } from "./hooks.js";
import FruitStill from "./fruit/FruitStill.jsx";
import "./hero.css";

const Fruit = lazy(() => import("./fruit/Fruit.jsx"));

class FruitBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Hero({ entries, apps, Preview, pathOf }) {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [opened, setOpened] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [stageRef, , visible] = useNearView();
  const reducedMotion = useReducedMotion();
  const railRef = useRef(null);
  const inputs = useRef([]);
  const open = useCallback(() => setOpened(true), []);

  const segment = SEGMENTS[selected];
  const findEntry = (index) =>
    entries.find((e) => e.id === SEGMENTS[index].pick);
  const entry = findEntry(selected);
  const count = entries.filter((e) => e.cat === segment.cat).length;
  const still = <FruitStill selected={selected} />;
  const motionOff = paused || reducedMotion;
  const values =
    motionOff && entry?.fields?.some((f) => f.name === "paused")
      ? { paused: true }
      : {};

  function choose(index) {
    const title = findEntry(index)?.title;
    setSelected(index);
    setPulse((n) => n + 1);
    setAnnouncement(SEGMENTS[index].cat + (title ? ", " + title : ""));

    // Scroll only the rail, so choosing a segment never moves the page.
    const rail = railRef.current;
    const label = inputs.current[index]?.parentElement;
    if (rail && label && rail.scrollWidth > rail.clientWidth)
      rail.scrollTo({
        left: label.offsetLeft - (rail.clientWidth - label.offsetWidth) / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
  }
  const step = (by) =>
    choose((selected + by + SEGMENTS.length) % SEGMENTS.length);

  function jump(e) {
    if (e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const index = e.key === "Home" ? 0 : SEGMENTS.length - 1;
    choose(index);
    inputs.current[index]?.focus({ preventScroll: true });
  }

  return (
    <section
      className="tl-hero"
      aria-labelledby="tl-hero-title"
      data-paused={motionOff || undefined}
    >
      <div className="tl-hero-stage" ref={stageRef}>
        <div className="tl-hero-copy">
          <h1 id="tl-hero-title">
            Good interfaces, <em>ready to peel.</em>
          </h1>
          <p className="tl-hero-lead">
            {entries.length} React components and blocks, plus {apps.length} AI
            apps. Copy the source, make it yours.
          </p>
          <div className="tl-hero-links">
            <a className="tl-hero-primary" href="/components">
              Browse components <ArrowRight aria-hidden="true" />
            </a>
            <a className="tl-hero-quiet" href="/docs">
              Get started
            </a>
            <a
              className="tl-hero-license"
              href="/LICENSE.txt"
              target="_blank"
              rel="noopener"
            >
              Free and open source, MIT
            </a>
          </div>
        </div>
        <div className="tl-hero-art" aria-hidden="true">
          <div className="tl-hero-fruit">
            <FruitBoundary fallback={still}>
              <Suspense fallback={still}>
                <Fruit
                  selected={selected}
                  peel={opened || reducedMotion ? 1 : 0}
                  paused={motionOff || !visible}
                  pulse={pulse}
                  onReady={open}
                />
              </Suspense>
            </FruitBoundary>
          </div>
        </div>
      </div>

      <div className="tl-hero-dock">
        <div className="tl-hero-controls">
          <div className="player" role="group" aria-label="Fruit controls">
            <button
              type="button"
              className="tl-hero-step"
              aria-label="Previous segment"
              onClick={() => step(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className="tl-hero-step"
              aria-label={motionOff ? "Play" : "Pause"}
              disabled={reducedMotion}
              onClick={() => setPaused(!paused)}
            >
              {motionOff ? (
                <Play aria-hidden="true" />
              ) : (
                <Pause aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="tl-hero-step"
              aria-label="Next segment"
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <fieldset className="tl-hero-picker">
            <legend className="tl-hero-sr">Component category</legend>
            <div className="tl-hero-rail" ref={railRef} onKeyDown={jump}>
              {SEGMENTS.map((s, i) => (
                <label className="tl-hero-segment" key={s.slug}>
                  <input
                    ref={(el) => {
                      inputs.current[i] = el;
                    }}
                    type="radio"
                    name="tl-hero-category"
                    value={s.slug}
                    checked={i === selected}
                    onChange={() => choose(i)}
                  />
                  <SegmentGlyph
                    size={24}
                    filled={i === selected}
                    className="tl-hero-glyph"
                  />
                  <span>{s.cat}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="tl-hero-specimen">
          {entry && (
            <div
              className="tl-hero-reveal"
              key={entry.id}
              role="group"
              aria-label={entry.title + " live preview"}
            >
              <Preview key={entry.id} item={entry} values={values} />
            </div>
          )}
        </div>
        <div className="tl-hero-details">
          <h2>
            {entry ? <a href={pathOf(entry)}>{entry.title}</a> : segment.cat}
          </h2>
          <p>{segment.line}</p>
          <a
            className="tl-hero-all"
            href={"/components/category/" + segment.slug}
          >
            All {count} {segment.cat} <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <p className="tl-hero-sr" role="status">
          {announcement}
        </p>
      </div>
    </section>
  );
}
