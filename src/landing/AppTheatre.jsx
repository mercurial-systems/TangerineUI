import React, {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ArrowRight, Download } from "lucide-react";
import SegmentGlyph from "./SegmentGlyph";
import { useNearView, useReducedMotion } from "./hooks";
import "./app-theatre.css";

// Matches the vertical tablist breakpoint in app-theatre.css.
const WIDE = "(min-width: 1100px)";

function watchWide(notify) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const isWide = () => window.matchMedia(WIDE).matches;

// Sits outside the inert wrapper so its message stays readable by everyone.
class PreviewBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="tl-apps-wait">
        <SegmentGlyph size={36} />
        <p>
          This preview could not load. The app and its source are still
          available.
        </p>
      </div>
    );
  }
}

export default function AppTheatre({ apps = [], appPages = {}, Workspace }) {
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState(false);
  const [viewRef, near, visible] = useNearView();
  const reduced = useReducedMotion();
  const wide = useSyncExternalStore(watchWide, isWide, () => false);
  const uid = useId();
  const listRef = useRef(null);
  const tabRefs = useRef([]);

  // Hold the entrance until the stage has actually been on screen.
  useEffect(() => {
    if (visible) setSeen(true);
  }, [visible]);

  // Scroll the list itself; scrollIntoView could move the page.
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[index];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const inset = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    list.scrollTo({
      left: tab.offsetLeft - inset,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [index, reduced]);

  const app = apps[index];
  if (!app) return null;

  const tabId = (item) => `${uid}-tab-${item.id}`;
  const panelId = `${uid}-panel`;
  const titleId = `${uid}-title`;

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    const last = apps.length - 1;
    let next;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <section
      className="tl-apps"
      aria-labelledby={titleId}
      style={{ "--tl-tone": app.tone }}
    >
      <div className="tl-apps-head">
        <h2 id={titleId}>
          Six whole apps, <em>seeds included.</em>
        </h2>
        <div className="tl-apps-intro">
          <p>
            Chat, code editing, interface generation, research, prompt
            comparison and code review. Each has React source and a streaming
            server route. Sample mode works without a key.
          </p>
          <a className="tl-apps-all" href="/apps">
            All AI apps <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="tl-apps-theatre">
        <div
          className="tl-apps-tabs"
          ref={listRef}
          role="tablist"
          aria-label="AI apps"
          aria-orientation={wide ? "vertical" : "horizontal"}
          onKeyDown={onKeyDown}
        >
          {apps.map((item, i) => (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={tabId(item)}
              className="tl-apps-tab"
              aria-selected={i === index}
              aria-controls={panelId}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
            >
              <span className="tl-apps-name">
                {item.title}
                <SegmentGlyph size={28} filled className="tl-apps-mark" />
              </span>{" "}
              <span className="tl-apps-kind">{item.category}</span>
            </button>
          ))}
        </div>

        <div
          className="tl-apps-panel"
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(app)}
        >
          <div
            className="tl-apps-set"
            ref={viewRef}
            data-seen={seen}
            data-visible={visible}
          >
            {apps.map((item, i) => (
              <div
                key={item.id}
                className="tl-apps-light"
                aria-hidden="true"
                data-on={i === index}
                style={{ "--tl-tone": item.tone }}
              />
            ))}
            <div className="tl-apps-lens">
              <div className="tl-apps-tilt" key={app.id}>
                <div className="tl-apps-stage" data-app={app.id}>
                  {near ? (
                    <PreviewBoundary key={app.id}>
                      <div
                        className="tl-apps-scale"
                        inert={true}
                        aria-hidden="true"
                      >
                        <Workspace
                          app={app}
                          Page={appPages["./studio/pages/" + app.id + ".jsx"]}
                          preview
                        />
                      </div>
                    </PreviewBoundary>
                  ) : (
                    <div className="tl-apps-wait" aria-hidden="true">
                      <SegmentGlyph size={36} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="tl-apps-details">
            <p>{app.summary}</p>
            <div className="tl-apps-links">
              <a className="tl-apps-open" href={"/apps/" + app.id}>
                Open {app.title} <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                className="tl-apps-zip"
                href={"/apps/" + app.id + ".zip"}
                download
              >
                <Download size={17} aria-hidden="true" /> Project ZIP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
