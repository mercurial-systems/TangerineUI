import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Download } from "../icons.jsx";
import SegmentGlyph from "./SegmentGlyph.jsx";
import FruitStill from "./fruit/FruitStill.jsx";
import { useNearView } from "./hooks.js";
import "./finale.css";

const LINKS = [
  ["Components", "/components"],
  ["AI", "/ai"],
  ["AI Apps", "/apps"],
  ["Blocks", "/blocks"],
  ["Docs", "/docs"],
  ["Saved", "/saved"],
];

function Step({ number, text }) {
  return (
    <li className="tl-step">
      <div className="tl-step-mark">
        <span className="tl-step-number">Step {number}</span>
        <span className="tl-step-glyphs" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <SegmentGlyph key={n} size={20} filled={n <= number} />
          ))}
        </span>
      </div>
      <div className="tl-step-body">
        <p className="tl-step-text">{text}</p>
      </div>
    </li>
  );
}

function NewTab() {
  return (
    <>
      <ArrowUpRight aria-hidden="true" />
      <span className="tl-finale-sr"> (opens in a new tab)</span>
    </>
  );
}

export default function Finale({ apps }) {
  const [horizon, , visible] = useNearView();
  const [risen, setRisen] = useState(false);
  useEffect(() => {
    if (visible) setRisen(true);
  }, [visible]);

  return (
    <div className="tl-finale">
      <section aria-labelledby="tl-finale-title">
        <div className="tl-finale-copy">
          <h2 id="tl-finale-title">
            Take the <em>whole fruit.</em>
          </h2>
          <p className="tl-finale-line" id="tl-finale-kit">
            Every component, plus all {apps.length} AI apps, in one ZIP.
          </p>
          <div className="tl-finale-actions">
            <a
              className="tl-finale-download"
              href="/tangerine.zip"
              download
              aria-describedby="tl-finale-kit"
            >
              <Download aria-hidden="true" />
              Download the kit
            </a>
            <a className="tl-finale-guide" href="/docs">
              Read the setup guide
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <ol className="tl-steps" role="list">
          <Step number={1} text="Copy one JSX file into your React project" />
          <Step number={2} text="Skip the installs. Bridle icons are built in" />
          <Step number={3} text="Change the props and styles, then ship" />
        </ol>

        <div
          className="tl-horizon"
          ref={horizon}
          data-risen={risen}
          aria-hidden="true"
        >
          <div className="tl-horizon-glow" />
          <div className="tl-horizon-fruit">
            <FruitStill />
          </div>
        </div>
      </section>

      <footer>
        <div className="tl-foot-top">
          <a className="tl-wordmark" href="/">
            <img src="/fruit.svg" width="32" height="32" alt="" />
            Tangerine
          </a>
          <div role="navigation" aria-label="Footer">
            <ul className="tl-foot-links" role="list">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="tl-foot-end">
          <a
            href="https://github.com/mercurial-systems/TangerineUI"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <NewTab />
          </a>
          <a href="/LICENSE.txt" target="_blank" rel="noopener noreferrer">
            MIT license
            <NewTab />
          </a>
          <p>Made by Mercurial Systems</p>
        </div>
      </footer>
    </div>
  );
}
