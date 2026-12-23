import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import SegmentGlyph from "./SegmentGlyph.jsx";
import FruitStill from "./fruit/FruitStill.jsx";
import { useCopy, useNearView } from "./hooks.js";
import "./finale.css";

const COMMAND = "npm install lucide-react";
const LABELS = { copied: "Copied", failed: "Copy failed" };
const LINKS = [
  ["Components", "/components"],
  ["AI", "/ai"],
  ["AI Apps", "/apps"],
  ["Blocks", "/blocks"],
  ["Docs", "/docs"],
  ["Saved", "/saved"],
];

function Step({ number, text, children }) {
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
        {children}
      </div>
    </li>
  );
}

function InstallCommand() {
  const [status, copy] = useCopy();
  // The button label resets on a timer; the recovery hint stays until a copy works.
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    if (status === "failed") setBlocked(true);
    if (status === "copied") setBlocked(false);
  }, [status]);

  let notice = "";
  if (status === "copied") notice = "Install command copied.";
  else if (blocked || status === "failed")
    notice = "Select the command to copy it.";

  return (
    <>
      <div className="tl-command">
        <code>{COMMAND}</code>
        <button
          type="button"
          className="tl-copy"
          data-status={status || "idle"}
          aria-label={status ? undefined : "Copy install command"}
          onClick={() => copy(COMMAND)}
        >
          <SegmentGlyph size={16} filled={status === "copied"} />
          {LABELS[status] || "Copy"}
        </button>
      </div>
      <p className="tl-command-notice" role="status">
        {notice}
      </p>
    </>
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
          <Step
            number={2}
            text="Install lucide-react if the component uses icons"
          >
            <InstallCommand />
          </Step>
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
