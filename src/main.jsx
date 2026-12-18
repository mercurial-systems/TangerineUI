import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Bookmark,
  Moon,
  Sun,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  LayoutGrid,
  Rows2,
  ChevronDown,
  SlidersHorizontal,
  Copy,
  Check,
  X,
  Download,
  Link2,
  RotateCcw,
  ArrowLeft,
  Menu,
  Command,
  CodeXml,
  Expand,
  Layers,
  Box,
  MousePointer2,
  GalleryHorizontal,
  Orbit,
  TextCursorInput,
  ChartNoAxesColumn,
  Type,
  Compass,
  Loader,
  Image,
  Bell,
} from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400-italic.css";
import hl from "highlight.js/lib/core";
import js from "highlight.js/lib/languages/javascript";
import css from "highlight.js/lib/languages/css";
import json from "highlight.js/lib/languages/json";
import "highlight.js/styles/github-dark.css";
import "./style.css";
import data from "./catalog.json";
hl.registerLanguage("javascript", js);
hl.registerLanguage("css", css);
hl.registerLanguage("json", json);
const modules = import.meta.glob("./kit/*.jsx", { eager: true }),
  raw = import.meta.glob("./kit/*.jsx", {
    query: "?raw",
    import: "default",
    eager: true,
  });
for (let item of data) {
  let key = "./kit/" + item.name + ".jsx";
  item.Component = modules[key].default;
  item.source = raw[key];
}
const categories = [
  "All",
  "Buttons",
  "Cards",
  "Inputs",
  "Motion",
  "Navigation",
  "Data",
  "Typography",
  "Backgrounds",
  "Feedback",
  "Loaders",
];
const icons = [
  LayoutGrid,
  MousePointer2,
  GalleryHorizontal,
  TextCursorInput,
  Orbit,
  Compass,
  ChartNoAxesColumn,
  Type,
  Image,
  Bell,
  Loader,
];
function persistent(key, defaultValue) {
  const [v, set] = useState(
    () => JSON.parse(localStorage.getItem(key) ?? "null") ?? defaultValue,
  );
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [v]);
  return [v, set];
}
function Modal({ close, children, kind = "" }) {
  let ref = useRef();
  useEffect(() => {
    let d = ref.current;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      className={kind}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>{children}</article>
    </dialog>
  );
}
function Clip({ value, children }) {
  let [status, set] = useState("");
  return (
    <button
      className="action"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Copy failed");
        }
        setTimeout(() => set(""), 1500);
      }}
    >
      {status ? (
        <>
          <Check />
          {status}
        </>
      ) : (
        children
      )}
    </button>
  );
}
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  PanelLeft,
  PanelLeftClose,
  Monitor,
  Smartphone,
  Tablet,
  Package,
  Settings2,
  FileCode2,
  Heart,
  Maximize2,
  Minimize2,
  ExternalLink,
} from "lucide-react";
const featured = [
  "Silk Waves",
  "Photo Stack",
  "Ember Button",
  "Solar Flux",
  "Particle Sphere",
  "Prism Knot",
  "Star Passage",
  "Kanban Board",
  "Holographic Pass",
  "Gliding Tabs",
  "Morphing Submit",
  "Expanding Gallery",
  "Magnetic Button",
  "Cipher Reveal",
  "Elastic Slider",
].map((t) => data.find((i) => i.title === t));
const largeBlocks = [
  "Revenue Overview",
  "Field Journal",
  "Agent Pipeline",
  "Team Access",
  "Release Timeline",
  "Focus Session",
].map((name) => data.find((i) => i.title === name));
const showcase = [
  "Agent Console",
  "Oracle Feed",
  "Signal Terrain",
  "Leverage Control",
  "Return Matrix",
  "Node Vitals",
  "Player Alias",
  "Service History",
  "Step History",
  "Agent Handoff",
  "Inference Budget",
  "Model Benchmark",
  "Market Breadth",
  "Region Monitor",
  "Edition Drop",
  "Host Overview",
  "Agent Fleet",
  "Liquidity Range",
];
const priority = (i) =>
  showcase.includes(i.title) ? showcase.indexOf(i.title) : showcase.length;
const all = [
  ...data
    .filter((i) => !i.familyOnly)
    .sort((a, b) => priority(a) - priority(b)),
  ...featured,
  ...largeBlocks,
  ...data.filter(
    (i) => i.familyOnly && !featured.includes(i) && !largeBlocks.includes(i),
  ),
];
import Workspace from "./studio/Workspace";
import apps from "./studio/apps.json";
import { Bot, Boxes, Sparkles, AppWindow } from "lucide-react";
const aiItems = all.filter((i) => i.cat === "AI");
const pages = import.meta.glob("./studio/pages/*.jsx", {
  import: "default",
  eager: true,
});
import assistantSource from "./studio/assistant.js?raw";
const appEntries = apps.map((a) => ({ ...a, cat: "Apps" }));
function AppCards({ limit = 6 }) {
  return (
    <div className="appCards">
      {apps.slice(0, limit).map((app) => (
        <div className={"appCard " + app.id} key={app.id}>
          <a href={"/apps/" + app.id}>
            <div className="mini" style={{ "--tint": app.tone }}>
              <div inert={true} aria-hidden="true">
                <Workspace
                  app={app}
                  Page={pages["./studio/pages/" + app.id + ".jsx"]}
                  preview
                />
              </div>
            </div>
            <div className="row">
              <h2>
                {app.title} <small>{app.category}</small>
              </h2>
              <ArrowUpRight />
            </div>
            <p>{app.summary}</p>
          </a>
          <div className="row">
            <a href={"/apps/" + app.id} className="openApp">
              Open app <ArrowRight />
            </a>
            <a href={"/apps/" + app.id + ".zip"} download>
              <Download /> Project ZIP
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
function Apps({ id }) {
  const app = apps.find((a) => a.id === id);
  const [wide, zoom] = useState(false);
  useEffect(() => {
    const exit = (e) => {
      if (e.key === "Escape") zoom(false);
    };
    window.addEventListener("keydown", exit);
    return () => window.removeEventListener("keydown", exit);
  }, []);
  const [tab, switchTab] = useState("Preview");
  const [file, choose] = useState("Page.jsx");
  const [ready, connect] = useState(false),
    [groq, identify] = useState(false);
  useEffect(() => {
    if (app)
      fetch("/api/model-status")
        .then((r) => r.json())
        .then((data) => {
          connect(!!data.ready);
          identify(!!data.groq);
        })
        .catch(() => {});
  }, [app]);

  if (!app)
    return (
      <>
        <div className="crumb">
          <Boxes /> AI app templates
        </div>
        <h1>
          AI apps <sup>{apps.length}</sup>
        </h1>
        <p>
          Chat with an LLM, edit code, or generate a working interface. Each
          project includes React source and a streaming model API.
        </p>
        <AppCards />
      </>
    );
  const sources = {
    "Page.jsx": pageSources["./studio/pages/" + app.id + ".jsx"].replace(
      "../shared",
      "./shared",
    ),
    "shared.jsx": shared,
    "system.jsx": systemCode,
    "Workspace.jsx": workspaceSource,
    "assistant.js": assistantSource,
    "workspace.css": workspaceStyle,
    "vite.config.js": serverSource,
    "config.json": JSON.stringify(app, null, 2),
  };
  return (
    <div
      className={"details appDetail " + (wide ? "expanded" : "")}
      style={{ "--identity": app.tone }}
    >
      <div className="crumb">
        <a href="/apps">AI Apps</a>
        <ChevronRight />
        {app.category}
      </div>
      <div className="row heading">
        <h1>{app.title}</h1>
        <a href={"/apps/" + app.id + ".zip"} className="primary" download>
          <Download />
          Project ZIP
        </a>
      </div>
      <p>{app.summary}</p>
      <div className="filters appTabs">
        {["Preview", "Source", "Setup"].map((t) => (
          <button
            className={tab === t ? "selected" : ""}
            key={t}
            onClick={() => switchTab(t)}
          >
            {t}
          </button>
        ))}
        <div className="spacer" />
        <button onClick={() => zoom(!wide)}>
          {wide ? "Exit fullscreen" : "Fullscreen"}
        </button>
      </div>
      <div hidden={tab !== "Preview"}>
        <Workspace
          app={app}
          Page={pages["./studio/pages/" + app.id + ".jsx"]}
          onSetup={() => switchTab("Setup")}
        />
        <p>
          {groq
            ? "GPT-OSS 120B runs on Groq. Live requests send prompts and relevant context to Groq. Sample mode uses scripted examples."
            : "Open Setup to connect a hosted provider. Sample mode uses scripted examples."}
        </p>
      </div>
      {tab === "Source" && (
        <div className="sourceBrowser">
          <div className="files">
            <strong>Project files</strong>
            {Object.keys(sources).map((x) => (
              <button
                key={x}
                aria-pressed={x === file}
                onClick={() => choose(x)}
              >
                <CodeXml />
                {x}
              </button>
            ))}
          </div>
          <Snippet key={file} value={sources[file]} title={file} />
        </div>
      )}
      {tab === "Setup" && (
        <div className="appGuide">
          <section>
            <small>01　 /　 PROJECT</small>
            <h2>Run locally</h2>
            <p>
              Extract the {app.title} ZIP. Open its folder in a terminal using
              Node 22.12 or newer. Set GROQ_API_KEY in the server shell before
              starting. Each download uses your own key from{" "}
              <a href="https://console.groq.com/keys">GroqCloud</a>.
            </p>
            <Snippet title="Terminal" value={"npm install\nnpm run dev"} />
            <a className="action" href={"/apps/" + app.id + ".zip"} download>
              <Download />
              Download {app.title}
            </a>
          </section>
          <section>
            <small>02　 /　 OPTIONAL</small>
            <h2>Use another provider</h2>
            <p>
              Set these variables in your server shell. Use a trusted chat
              completions endpoint and replace the placeholders. These settings
              override Groq.
            </p>
            <Snippet
              title="Server shell"
              value={
                'export MODEL_URL="https://your-provider.example/v1/chat/completions"\nexport MODEL_ID="your-model"\nexport MODEL_KEY="your-key"\nnpm run dev'
              }
            />
            <p>
              Restart the server, then select Live model. Requests send your
              input to the provider and may incur charges.
            </p>
            <span className="modelStatus">
              {groq
                ? "Groq · GPT-OSS 120B connected"
                : ready
                  ? "Model configured on this server"
                  : "This server is in sample mode"}
            </span>
          </section>
          <section>
            <small>03　 /　 DATA</small>
            <h2>Local storage and hosting</h2>
            <p>
              {app.title} stores work in this browser. Clear site data to remove
              it. Hosted AI sends relevant content to the provider. Static
              builds have no server API. For public hosting, add authentication
              and rate limits to the server route in assistant.js.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
const pageSources = import.meta.glob("./studio/pages/*.jsx", {
  eager: true,
  query: "?raw",
  import: "default",
});
import systemCode from "./studio/system.jsx?raw";
import shared from "./studio/shared.jsx?raw";
import workspaceSource from "./studio/Workspace.jsx?raw";
import workspaceStyle from "./studio/workspace.css?raw";
import serverSource from "./studio/server.js?raw";

const groups = [
  "AI",
  "Motion",
  "Buttons",
  "Cards",
  "Inputs",
  "Navigation",
  "Data",
  "Typography",
  "Backgrounds",
  "Feedback",
  "Loaders",
  "Blocks",
];
const ordered = groups.flatMap((g) => all.filter((i) => i.cat === g));
const pathOf = (i) =>
  i.cat === "Apps"
    ? "/apps/" + i.id
    : i.cat === "AI"
      ? "/ai/" + i.id
      : "/" + (i.cat === "Blocks" ? "blocks" : "components") + "/" + i.id;
function go(path) {
  if (location.pathname !== path || location.hash)
    history.pushState(null, "", path);
  window.dispatchEvent(new Event("popstate"));
}
function IconBtn({ label, children, ...props }) {
  return (
    <button className="icon" aria-label={label} title={label} {...props}>
      {children}
    </button>
  );
}
function Hero() {
  let [idx, change] = useState(0),
    [pause, stop] = useState(false);
  const art = [featured[3], featured[0], featured[5], featured[6]][idx];
  return (
    <section className="hero">
      <div className="frame">
        <div className="art" key={idx}>
          <art.Component paused={pause} />
        </div>
        <div className="intro">
          <a className="eyebrow" href="/docs">
            <i />
            Free & open source
            <ChevronRight />
          </a>
          <h1>
            Tangerine <em>UI</em>
          </h1>
          <p>
            {all.length} React components and blocks, plus 6 AI apps. <br />
            Copy, customize, and ship for free.
          </p>
          <div className="actions">
            <a href="/components" className="primary">
              Browse components <ArrowRight />
            </a>
            <a href="/docs" className="action">
              <BookOpen />
              Get started
            </a>
          </div>
        </div>
        <div className="player">
          <a href={pathOf(art)}>
            {art.title}
            <ArrowUpRight />
          </a>
          <IconBtn
            label="Previous animation"
            onClick={() => change((idx + 3) % 4)}
          >
            <ChevronLeft />
          </IconBtn>
          <IconBtn
            label={pause ? "Play" : "Pause"}
            onClick={() => stop(!pause)}
          >
            {pause ? <Play /> : <Pause />}
          </IconBtn>
          <IconBtn label="Next animation" onClick={() => change((idx + 1) % 4)}>
            <ChevronRight />
          </IconBtn>
        </div>
      </div>
    </section>
  );
}
class PreviewGuard extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div>
        Invalid preview value.{" "}
        <button onClick={() => this.setState({ failed: false })}>Retry</button>
      </div>
    ) : (
      this.props.children
    );
  }
}
function Preview({ item, values = {} }) {
  return (
    <div
      className="stage"
      data-category={item.cat}
      data-name={item.id}
      style={{
        background:
          item.bg === "#e0e8f2"
            ? "radial-gradient(ellipse at 35% 20%,#7860a6,transparent 65%),linear-gradient(125deg,#1f2636,#7c5170)"
            : item.bg || undefined,
      }}
    >
      <PreviewGuard>
        <item.Component {...values} />
      </PreviewGuard>
    </div>
  );
}
function Tiles({ items, save, saved, compact = false }) {
  return (
    <div className={"tiles " + (compact ? "compact" : "")}>
      {items.map((i) => (
        <div className="tile" data-kind={i.cat} data-entry={i.id} key={i.id}>
          <div
            className="live"
            onClick={(e) => {
              if (
                !e.target.closest(
                  "button,a,input,textarea,select,form,summary,label,[draggable=true],dialog,[role=slider]",
                )
              )
                go(pathOf(i));
            }}
          >
            <Preview item={i} />
            <a
              className="expand"
              href={pathOf(i)}
              aria-label={"Open " + i.title}
            >
              <ArrowUpRight />
            </a>
          </div>
          <div className="caption">
            <a href={pathOf(i)}>{i.title}</a>
            <IconBtn
              label={saved.includes(i.id) ? "Unsave" : "Save"}
              onClick={() => save(i)}
            >
              <Bookmark fill={saved.includes(i.id) ? "currentColor" : "none"} />
            </IconBtn>
          </div>
        </div>
      ))}
    </div>
  );
}
function Home(props) {
  return (
    <>
      <Hero />
      <main className="frame gallery">
        <div className="row">
          <h2>Featured components</h2>
          <a className="all" href="/components">
            View all <ArrowRight />
          </a>
        </div>
        <Tiles
          items={[
            featured[0],
            ...all
              .filter((i) => !i.familyOnly && !["Blocks", "AI"].includes(i.cat))
              .slice(0, 8),
          ]}
          {...props}
        />
        <div className="row">
          <h2>AI components</h2>
          <a className="all" href="/ai">
            Explore AI <ArrowRight />
          </a>
        </div>
        <Tiles items={aiItems.slice(0, 3)} {...props} />
        <div className="row">
          <h2>AI apps</h2>
          <a className="all" href="/apps">
            View all <ArrowRight />
          </a>
        </div>
        <AppCards limit={3} />
        <div className="row">
          <h2>Blocks</h2>
          <a className="all" href="/blocks">
            View all <ArrowRight />
          </a>
        </div>
        <Tiles
          items={all.filter((i) => i.cat === "Blocks").slice(0, 3)}
          {...props}
        />
        <footer>
          <a href="/docs">Documentation</a>
          <a href="/LICENSE.txt" target="_blank">
            MIT license ↗
          </a>
          <a href="/tangerine.zip" download>
            Download kit ↓
          </a>
        </footer>
      </main>
    </>
  );
}
function Sidebar({ item, page, filter, close }) {
  let [query, set] = useState(""),
    [folded, fold] = useState(() =>
      groups.filter(
        (g) =>
          g !==
          (item?.cat ||
            filter ||
            (page === "ai" ? "AI" : page === "blocks" ? "Blocks" : "Motion")),
      ),
    );
  let ref = useRef();
  useEffect(() => {
    if (item || filter || page === "ai" || page === "blocks") {
      set("");
      fold(
        groups.filter(
          (x) =>
            x !== (item?.cat || filter || (page === "ai" ? "AI" : "Blocks")),
        ),
      );
      requestAnimationFrame(() =>
        ref.current
          ?.querySelector("[aria-current]")
          ?.scrollIntoView({ block: "center" }),
      );
    }
  }, [item, filter, page]);
  return (
    <aside>
      <div className="switches">
        {[
          ["components", LayoutGrid, "UI"],
          ["ai", Bot, "AI"],
          ["blocks", Boxes, "Blocks"],
          ["apps", AppWindow, "Apps"],
        ].map(([k, I, label]) => (
          <a
            key={k}
            aria-label={label}
            title={label}
            href={"/" + k}
            className={page === k ? "picked" : ""}
          >
            <I />
            {page === k && <span>{label}</span>}
          </a>
        ))}
      </div>
      <div className="sideTop">
        <label>
          <Search />
          <input
            value={query}
            onChange={(e) => set(e.target.value)}
            placeholder="Filter library…"
          />
        </label>
        <IconBtn label="Close navigation" onClick={close}>
          <X />
        </IconBtn>
      </div>
      <div className="tree" ref={ref}>
        {!query && (
          <>
            <a className={page === "docs" ? "selected" : ""} href="/docs">
              <BookOpen />
              Getting started
            </a>
            <a
              className={
                !item && page === "components" && !filter ? "selected" : ""
              }
              href="/components"
            >
              <LayoutGrid />
              All components
            </a>
            <a href="/saved" className={page === "saved" ? "selected" : ""}>
              <Bookmark />
              Saved
            </a>
          </>
        )}
        {(query || page === "apps") && (
          <div className="group">
            <div>
              <a href="/apps">
                <AppWindow />
                All AI apps
              </a>
            </div>
            {appEntries
              .filter((a) =>
                a.title.toLowerCase().includes(query.toLowerCase()),
              )
              .map((a) => (
                <a
                  key={a.id}
                  aria-current={
                    location.pathname === pathOf(a) ? "page" : undefined
                  }
                  href={pathOf(a)}
                >
                  {a.title}
                </a>
              ))}
          </div>
        )}
        {groups
          .filter(
            (g) =>
              query ||
              (page === "ai"
                ? g === "AI"
                : page === "apps"
                  ? false
                  : page === "blocks"
                    ? g === "Blocks"
                    : true),
          )
          .map((g, j) => {
            const items = ordered.filter(
                (i) =>
                  i.cat === g &&
                  i.title.toLowerCase().includes(query.toLowerCase()),
              ),
              closed = !query && folded.includes(g),
              I = g === "AI" ? Bot : icons[categories.indexOf(g)] || Layers;
            return items.length ? (
              <div className="group" key={g}>
                <div>
                  <a
                    href={
                      g === "AI"
                        ? "/ai"
                        : g === "Blocks"
                          ? "/blocks"
                          : "/components/category/" + g.toLowerCase()
                    }
                    className={filter === g ? "selected" : ""}
                  >
                    <I />
                    {g === "AI" ? "AI components" : g}{" "}
                    <small>{items.length}</small>
                  </a>
                  <button
                    aria-label={"Toggle " + g}
                    aria-expanded={!closed}
                    onClick={() =>
                      fold(
                        closed ? folded.filter((x) => x !== g) : [...folded, g],
                      )
                    }
                  >
                    {closed ? <ChevronRight /> : <ChevronDown />}
                  </button>
                </div>
                {!closed &&
                  items.map((i) => (
                    <a
                      key={i.id}
                      href={pathOf(i)}
                      aria-current={item === i ? "page" : undefined}
                    >
                      {i.title}
                    </a>
                  ))}
              </div>
            ) : null;
          })}
        {![...all, ...appEntries].some((i) =>
          i.title.toLowerCase().includes(query.toLowerCase()),
        ) && <p>No matches</p>}
      </div>
    </aside>
  );
}
function Snippet({ value, title = "Usage" }) {
  return (
    <div className="snippet">
      <div className="row">
        <span>{title}</span>
        <Clip value={value}>
          <Copy />
          Copy
        </Clip>
      </div>
      <pre>
        <code
          dangerouslySetInnerHTML={{
            __html: hl.highlight(value, {
              language: title.endsWith(".css")
                ? "css"
                : title.endsWith(".json")
                  ? "json"
                  : "javascript",
            }).value,
          }}
        />
      </pre>
    </div>
  );
}
function Guide() {
  return (
    <div className="guide">
      <div className="crumb">Documentation / Introduction</div>
      <h1>Getting started</h1>
      <p>
        Tangerine is a free library of {data.length} standalone React components
        and blocks. Each JSX file includes its own styles. Choose a component
        from the sidebar to try it and copy the source.
      </p>
      <div className="actions">
        <a className="primary" href="/components">
          Explore components <ArrowRight />
        </a>
        <a className="action" href="/tangerine.zip" download>
          <Download />
          Download kit
        </a>
      </div>
      <h2>1. Set up React</h2>
      <p>
        Use a React 18+ project with JSX support. To start a new project with
        Vite, run the following in your terminal.
      </p>
      <Snippet
        title="Terminal"
        value={
          "npm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm install lucide-react\nnpm run dev"
        }
      />
      <h2>2. Add a component</h2>
      <p>
        Download <a href="/components/ember-button">Ember Button</a> and place
        EmberButton.jsx next to App.jsx. Replace the contents of App.jsx with
        the example below.
      </p>
      <Snippet
        title="App.jsx"
        value={
          'import EmberButton from "./EmberButton"\n\nexport default function App() {\n  return <EmberButton label="Create" onClick={() => alert("Ready")} />\n}'
        }
      />
      <h2>3. Customize and ship</h2>
      <p>
        Edit the props in the playground and copy the resulting usage snippet.
        Adjust the scoped CSS in the file to match your design. Connect your own
        event handlers and services for forms, account actions and data. Replace
        demo image URLs with your own assets.
      </p>
      <h2>AI components and full apps</h2>
      <p>
        Choose an <a href="/ai">AI component</a> to embed an interaction in your
        interface. For an end-to-end starting point, open{" "}
        <a href="/apps">AI Apps</a> and download a project. Each includes a
        React workspace, a streaming server handler, local demo logic and setup
        instructions. The full kit contains these projects inside the apps
        directory.
      </p>
      <h2>License</h2>
      <p>
        Use and modify the code commercially or personally. Include the{" "}
        <a href="/LICENSE.txt" target="_blank">
          MIT license
        </a>{" "}
        with redistributed code. Third-party assets and packages retain their
        own terms.
      </p>
    </div>
  );
}
function Details({ item: i, saved, save }) {
  let [code, show] = useState(false),
    [v, set] = useState({}),
    [key, reset] = useState(0),
    [size, width] = useState(0),
    [full, expand] = useState(false),
    [event, report] = useState("");
  const index = ordered.indexOf(i),
    prev = ordered.at(index - 1),
    next = ordered[(index + 1) % ordered.length];
  const editable = i.fields.filter(
    (f) =>
      f.initial != null &&
      f.initial !== "" &&
      f.name !== "zone" &&
      !/^https?:|^data:/.test(String(f.initial)),
  );
  const listeners = Object.fromEntries(
    i.fields
      .filter((f) => /^on[A-Z]/.test(f.name))
      .map((f) => [f.name, () => report(f.name + " triggered")]),
  );
  const props = Object.entries(v)
    .map(([k, x]) => " " + k + "={" + JSON.stringify(x) + "}")
    .join("");
  const use =
    "import " +
    i.name +
    ' from "./' +
    i.name +
    '"\n\nexport default function Example() {\n  return ' +
    (i.fields.some((f) => f.name === "paused") || i.id === "expanding-gallery"
      ? "<div style={{ height: 400 }}>\n    <" +
        i.name +
        props +
        " />\n  </div>"
      : "<" + i.name + props + " />") +
    "\n}";
  const lucide = i.source.includes("lucide-react");
  useEffect(() => {
    function escape(e) {
      if (e.key === "Escape") expand(false);
    }
    window.addEventListener("keydown", escape);
    document.body.style.overflow = full ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", escape);
    };
  }, [full]);
  return (
    <div className="details">
      <div className="crumb">
        <a
          href={
            i.cat === "AI"
              ? "/ai"
              : i.cat === "Blocks"
                ? "/blocks"
                : "/components"
          }
        >
          {i.cat === "AI"
            ? "AI components"
            : i.cat === "Blocks"
              ? "Blocks"
              : "Components"}
        </a>
        <ChevronRight />
        {i.cat !== "Blocks" && i.cat !== "AI" && (
          <>
            <a href={"/components/category/" + i.cat.toLowerCase()}>{i.cat}</a>
            <ChevronRight />
          </>
        )}
        {i.title}
      </div>
      <div className="row heading">
        <h1>{i.title}</h1>
        <IconBtn label="Save" onClick={() => save(i)}>
          <Bookmark fill={saved.includes(i.id) ? "currentColor" : "none"} />
        </IconBtn>
        <Clip value={location.href}>
          <Link2 />
          Link
        </Clip>
      </div>
      {i.note && <p>{i.note}</p>}
      <div className={"playground " + (full ? "full" : "")}>
        <div className="toolbar">
          <button className={!code ? "chosen" : ""} onClick={() => show(false)}>
            Preview
          </button>
          <button className={code ? "chosen" : ""} onClick={() => show(true)}>
            <CodeXml />
            Code
          </button>
          <div className="spacer" />
          {!code &&
            [Monitor, Tablet, Smartphone].map((I, j) => (
              <IconBtn
                key={j}
                label={["Desktop", "Tablet", "Phone"][j]}
                aria-pressed={size === j}
                onClick={() => width(j)}
              >
                <I />
              </IconBtn>
            ))}
          <IconBtn
            label="Reset"
            onClick={() => {
              reset(key + 1);
              set({});
              report("");
              width(0);
            }}
          >
            <RotateCcw />
          </IconBtn>
          <IconBtn
            label={full ? "Exit fullscreen" : "Fullscreen"}
            onClick={() => expand(!full)}
          >
            {full ? <Minimize2 /> : <Maximize2 />}
          </IconBtn>
        </div>
        {code ? (
          <Snippet value={i.source} title={i.name + ".jsx"} />
        ) : (
          <>
            <div
              className="viewport"
              style={{ maxWidth: ["100%", 640, 360][size] }}
              key={key}
            >
              <Preview item={i} values={{ ...listeners, ...v }} />
            </div>
            {editable.length > 0 && (
              <div className="controls">
                {editable.map(({ name, initial }) => {
                  let val = v[name] ?? initial;
                  return (
                    <label key={name}>
                      {name}
                      <input
                        type={
                          typeof initial === "boolean"
                            ? "checkbox"
                            : typeof initial === "number"
                              ? "number"
                              : /^#[0-9a-f]{6}$/i.test(initial)
                                ? "color"
                                : "text"
                        }
                        value={val}
                        checked={!!val}
                        step="any"
                        onChange={(e) =>
                          set({
                            ...v,
                            [name]:
                              typeof initial === "boolean"
                                ? e.target.checked
                                : typeof initial === "number"
                                  ? Math.max(
                                      name === "temp" ? -500 : 0,
                                      Math.min(999999, Number(e.target.value)),
                                    )
                                  : e.target.value,
                          })
                        }
                      />
                    </label>
                  );
                })}
              </div>
            )}
            {event && <output>{event}</output>}
          </>
        )}
      </div>
      <div className="actions">
        <Clip value={i.source}>
          <Copy />
          Copy JSX
        </Clip>
        <a
          className="action"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(i.source)}
          download={i.name + ".jsx"}
        >
          <Download />
          Download
        </a>
      </div>
      {i.cat === "AI" && (
        <div className="aiBanner" style={{ marginTop: 24 }}>
          <Bot />
          <div>
            <b>Try a complete workflow</b>
            <small>Open an app with a streaming backend template.</small>
          </div>
          <a
            className="action"
            href={
              "/apps/" +
              (/approval|safety|routing|tool/.test(i.id)
                ? "trace"
                : /citations|memory|connector/.test(i.id)
                  ? "atlas"
                  : /artifact|diff|code/.test(i.id)
                    ? "forge"
                    : /queue|todo|activity/.test(i.id)
                      ? "canvas"
                      : /meter|receipt/.test(i.id)
                        ? "prism"
                        : "orbit")
            }
          >
            Open app <ArrowRight />
          </a>
        </div>
      )}
      <h2>Installation</h2>
      <p>
        Save <b>{i.name}.jsx</b> next to your page in a React project.{" "}
        {lucide
          ? "Install the icon package below."
          : "No additional packages required."}{" "}
        <a href="/docs">Setup guide ↗</a>
      </p>
      {lucide && <Snippet title="Terminal" value="npm install lucide-react" />}
      <Snippet value={use} />
      {i.fields.length > 0 && (
        <>
          <h2>Props</h2>
          <div className="params">
            {i.fields.map((f) => (
              <div key={f.name}>
                <code>{f.name}</code>
                <span>
                  {f.type?.replace("Literal", "").replace("Expression", "") ||
                    (f.name === "inputProps"
                      ? "Object"
                      : f.name === "children"
                        ? "ReactNode"
                        : "Callback")}
                </span>
                <code>{f.example || "—"}</code>
              </div>
            ))}
          </div>
        </>
      )}
      <footer>
        <a href={pathOf(prev)}>
          <ArrowLeft />
          {prev.title}
        </a>
        <a href={pathOf(next)}>
          {next.title}
          <ArrowRight />
        </a>
      </footer>
    </div>
  );
}
function Catalog({ page, filter, ...props }) {
  let [limit, more] = useState(18),
    [sort, order] = useState("Featured"),
    [list, layout] = persistent("list", false);
  let entries = all.filter((i) =>
    page === "saved"
      ? props.saved.includes(i.id)
      : page === "ai"
        ? i.cat === "AI"
        : page === "blocks"
          ? i.cat === "Blocks"
          : filter
            ? i.cat === filter
            : i.cat !== "Blocks",
  );
  if (sort !== "Featured")
    entries.sort(
      (a, b) => a.title.localeCompare(b.title) * (sort === "A–Z" ? 1 : -1),
    );
  return (
    <>
      <div className="row catalog">
        <h1>
          {page === "saved"
            ? "Saved"
            : page === "ai"
              ? "AI components"
              : page === "blocks"
                ? "Blocks"
                : filter || "Components"}{" "}
          <sup>{entries.length}</sup>
        </h1>
        <select
          aria-label="Sort"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          {["Featured", "A–Z", "Z–A"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <IconBtn label="Change layout" onClick={() => layout(!list)}>
          {list ? <LayoutGrid /> : <Rows2 />}
        </IconBtn>
      </div>
      {page === "ai" && (
        <div className="aiBanner">
          <Bot />
          <div>
            <b>Building a complete AI app?</b>
            <small>Explore six working templates with server routes.</small>
          </div>
          <a href="/apps" className="action">
            Apps <ArrowRight />
          </a>
        </div>
      )}
      {page === "components" && (
        <div className="filters">
          {categories.map((c) => (
            <a
              className={c === (filter || "All") ? "selected" : ""}
              href={
                "/components" +
                (c === "All" ? "" : "/category/" + c.toLowerCase())
              }
              key={c}
            >
              {c}
            </a>
          ))}
        </div>
      )}
      <Tiles items={entries.slice(0, limit)} {...props} compact={list} />
      {!entries.length && (
        <p>
          Bookmark components to keep them here.{" "}
          <a href="/components">Explore the library →</a>
        </p>
      )}
      {entries.length > limit && (
        <button className="more action" onClick={() => more(limit + 24)}>
          Show more <ChevronDown />
        </button>
      )}
    </>
  );
}
function App() {
  let [path, route] = useState(location.pathname),
    [saved, store] = persistent("saved", []),
    [search, find] = useState(false),
    [q, type] = useState(""),
    [menu, toggle] = useState(false),
    [hidden, hide] = useState(false);
  let [, page, id, cat] = path.split("/"),
    item = data.find((i) => i.id === id),
    filter = groups.find((g) => g.toLowerCase() === cat);
  let props = {
    saved,
    save: (i) =>
      store(
        saved.includes(i.id)
          ? saved.filter((s) => s !== i.id)
          : [...saved, i.id],
      ),
  };
  const hits = [...appEntries, ...all].filter((i) =>
    (i.title + " " + i.cat + " " + (i.category || ""))
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  function open() {
    type("");
    find(true);
  }
  useEffect(() => {
    function change() {
      route(location.pathname);
      toggle(false);
      find(false);
      window.scrollTo(0, 0);
    }
    function click(e) {
      let a = e.target.closest("a");
      if (
        !a ||
        e.defaultPrevented ||
        a.target ||
        a.hasAttribute("download") ||
        a.origin !== location.origin ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      e.preventDefault();
      if (a.hash) {
        go("/" + a.hash.slice(1));
      } else go(a.pathname);
    }
    function keyboard(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        open();
      }
      if (e.key === "Escape") toggle(false);
    }
    function hash() {
      const slug = location.hash.slice(1),
        entry = data.find((i) => i.id === slug);
      go(entry ? pathOf(entry) : "/" + slug);
    }
    if (location.hash) hash();
    window.addEventListener("hashchange", hash);
    document.addEventListener("click", click);
    window.addEventListener("keydown", keyboard);
    window.addEventListener("popstate", change);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("popstate", change);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  useEffect(() => {
    document.title =
      (apps.find((a) => a.id === id)?.title ||
        item?.title ||
        filter ||
        {
          ai: "AI components",
          apps: "AI Apps",
          docs: "Getting started",
          blocks: "Blocks",
          components: "Components",
          saved: "Saved",
        }[page] ||
        "Free React components") + " — Tangerine UI";
  }, [path]);
  return (
    <div
      className={
        "site " +
        (page ? "inside " : "") +
        (menu ? "opened " : "") +
        (hidden ? "hiddenSide" : "")
      }
    >
      <header>
        <div className="frame bar">
          {page && (
            <IconBtn
              label="Toggle sidebar"
              onClick={() =>
                innerWidth <= 900 ? toggle(!menu) : hide(!hidden)
              }
            >
              <PanelLeft />
            </IconBtn>
          )}
          <a className="brand" href="/">
            <img src="/fruit.svg" width="32" alt="" />
            Tangerine
          </a>
          <nav>
            <a
              className={page === "components" ? "current" : ""}
              href="/components"
            >
              Components
            </a>
            <a className={page === "ai" ? "current" : ""} href="/ai">
              <Sparkles size={15} /> AI
            </a>
            <a className={page === "apps" ? "current" : ""} href="/apps">
              AI Apps
            </a>
            <a className={page === "blocks" ? "current" : ""} href="/blocks">
              Blocks
            </a>
            <a className={page === "docs" ? "current" : ""} href="/docs">
              Docs
            </a>
          </nav>
          <button className="search" onClick={open} aria-label="Search">
            <Search />
            <span>Search library...</span>
            <kbd>⌘ K</kbd>
          </button>
          <a href="/saved" className="icon" aria-label="Saved components">
            <Bookmark fill={page === "saved" ? "currentColor" : "none"} />
          </a>
          <a
            className="icon github"
            href="https://github.com/mercurial-systems/TangerineUI"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tangerine on GitHub"
            title="Tangerine on GitHub"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
            </svg>
          </a>
          <a className="action download" href="/tangerine.zip" download>
            <Download />
            <span>Download kit</span>
          </a>
          {!page && (
            <button
              aria-label="Menu"
              className="mobile icon"
              onClick={() => toggle(!menu)}
            >
              <Menu />
            </button>
          )}
        </div>
      </header>
      {page ? (
        <div className="shell">
          {menu && (
            <button
              className="shade"
              onClick={() => toggle(false)}
              aria-label="Dismiss menu"
            />
          )}
          <Sidebar
            item={item}
            page={page}
            filter={filter}
            close={() => toggle(false)}
          />
          <main className="content" data-page={page} key={path}>
            {page === "apps" ? (
              <Apps id={id} />
            ) : item ? (
              <Details item={item} {...props} />
            ) : page === "docs" ? (
              <Guide />
            ) : (
              <Catalog page={page} filter={filter} {...props} />
            )}
          </main>
        </div>
      ) : (
        <Home {...props} />
      )}
      {search && (
        <Modal close={() => find(false)} kind="finder">
          <div className="row">
            <Search />
            <input
              autoFocus
              placeholder="Search components, AI and apps"
              value={q}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && hits.length) go(pathOf(hits[0]));
              }}
            />
            <IconBtn label="Close" onClick={() => find(false)}>
              <X />
            </IconBtn>
          </div>
          {hits.map((i) => (
            <a href={pathOf(i)} key={i.id}>
              {i.title}
              <small>{i.cat}</small>
            </a>
          ))}
          {!hits.length && <p>No results</p>}
        </Modal>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
