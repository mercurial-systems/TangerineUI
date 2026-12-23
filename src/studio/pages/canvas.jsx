import React, { useState } from "react";
import {
  Monitor,
  Smartphone,
  Code2,
  ArrowUp,
  Undo2,
  Redo2,
  Eye,
  Layers,
  Sun,
  Disc,
  Orbit,
} from "../../icons.jsx";
import { Meter, useStore, Save, CopyText, clean } from "../shared";
const themes = [
  ["Eclipse", Orbit, "After light."],
  ["Editorial", Sun, "Quiet forms."],
  ["Vinyl", Disc, "Night shift."],
];
const colors = ["#ff9345", "#8abefe", "#bba2ef", "#bbd570", "#f695b4"];
function page(title, color, theme) {
  const safe = title.replace(/[^\p{L}\p{N} .!?'-]/gu, "").slice(0, 60);
  const label = themes[theme][0];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safe || themes[theme][2]}</title>
<style>
*{box-sizing:border-box}
:root{--accent:${color}}
body{margin:0;background:#100e11;color:#fff;font:13px system-ui;min-height:100svh;display:flex;flex-direction:column}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:26px 6%;font-size:11px}
header strong{font-size:20px;letter-spacing:-1.2px}
main{flex:1;position:relative;isolation:isolate;display:grid;place-content:center;justify-items:center;text-align:center;padding:64px 6%;overflow:hidden}
small{letter-spacing:.24em;font-size:10px}
h1{font:italic clamp(44px,13vw,125px)/.97 Georgia;letter-spacing:-.075em;margin:22px 0;max-width:88vw;overflow-wrap:anywhere;text-wrap:balance}
i{position:absolute;z-index:-1}
footer{font-family:monospace;text-transform:uppercase;letter-spacing:.12em}
${
  theme === 0
    ? `
body{background:radial-gradient(ellipse at 50% 62%,color-mix(in srgb,var(--accent) 30%,#0b0a0e),#0b0a0e 72%)}
main:before{content:"";position:absolute;inset:0;background:radial-gradient(#fff9 .55px,transparent .9px) 0 0/49px 39px,radial-gradient(#fff5 .5px,transparent 1px) 10px 23px/71px 78px;z-index:-2}
i{border-radius:50%;width:min(67vw,70vh);aspect-ratio:1;left:50%;top:50%;transform:translate(-50%,-50%);background:radial-gradient(ellipse at 40% 67%,#0a080d 48%,#24161b 63%,var(--accent) 75%,#fff);box-shadow:0 -3px 5px #fff,0 -10px 25px var(--accent),0 -20px 80px var(--accent)}
i:after{content:"";position:absolute;inset:35% -24%;border:1px solid #fffa;border-radius:100%;transform:rotate(-24deg);mask-image:linear-gradient(black 2%,transparent 10% 56%,black 80%)}
h1{text-shadow:0 3px 22px #0009}small{color:var(--accent)}`
    : theme === 1
      ? `
body{background:#f4efdf;color:#211e19}
i{width:68vw;height:90%;left:16%;top:5%;border-radius:48% 52%;transform:rotate(-25deg);background:radial-gradient(ellipse at 33% 22%,#fffbd4,var(--accent) 52%,#4b253b);box-shadow:inset 0 -15px 34px #401b2144}
main{border-block:1px solid #211e1922}
h1{font-style:normal}
`
      : `
body{background:var(--accent);color:#17161b}
main{justify-content:start;text-align:left;justify-items:start}
i{width:70vw;aspect-ratio:1;border-radius:50%;right:-21vw;top:50%;transform:translateY(-50%);background:radial-gradient(circle,#111 1%,var(--accent) 1.2% 15%,transparent 15.2%),repeating-radial-gradient(circle,transparent 0 2px,#17171a88 3px 4px),conic-gradient(#111,#555,#0a0a0a,#444,#181818,#111);box-shadow:-20px 22px 48px #0004}
h1{font:900 clamp(52px,12vw,126px)/.88 system-ui;letter-spacing:-.09em;max-width:51vw;text-transform:uppercase}
`
}
</style></head>
<body data-design="${label}"><header><strong>${["◒ Umbra", "✳ Forma", "◉ Mono FM"][theme]}</strong><span>${["OBSERVATORY　 /　 01", "Design archive　 /　 Vol. 08", "STEREO　 /　 96.3"][theme]}</span></header>
<main><i></i><small>${["CELESTIAL STUDIES", "INDEPENDENT STUDIO", "ON ROTATION"][theme]}</small><h1>${safe || themes[theme][2]}</h1></main>
<footer>${["Solar series", "Selected works", "Midnight edition"][theme]}<span>01 — 08</span></footer></body></html>`;
}
export default function Canvas({ preview, run, mode }) {
  const [versions, save] = useStore(
    "canvas",
    [page("", colors[0], 0)],
    preview,
  );
  const [future, redo] = useState([]),
    [code, set] = useState(false),
    [mobile, size] = useState(false),
    [q, type] = useState(""),
    [custom, tint] = useState(colors[0]);
  const html = versions[0],
    theme = themes.findIndex(([label]) =>
      html.includes('data-design="' + label + '"'),
    ),
    accent = html.match(/--accent:(#[a-f0-9]{6})/i)?.[1];
  const color = accent || custom;
  const headline = html.match(/<h1>([^<]*)<\/h1>/i)?.[1];
  function commit(value) {
    if (value === html) return;
    save([value, ...versions].slice(0, 20));
    redo([]);
  }
  const editing = React.useRef(false);
  function send(e) {
    e.preventDefault();
    run(
      q + "\nAccent " + color + "\nCurrent HTML:\n" + html,
      page(q, color, Math.max(0, theme)),
      (x) => {
        commit(clean(x));
        set(false);
        type("");
      },
    );
  }
  return (
    <div className="editorLayout builder">
      <div className="agentPane">
        <div className="srow">
          <Layers />
          <b>Design assistant</b>
        </div>
        <span className="kicker">Starting point</span>
        <div className="themes">
          {themes.map(([label, Icon], i) => (
            <button
              key={label}
              aria-pressed={i === theme}
              onClick={() => {
                commit(page("", color, i));
                set(false);
              }}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
        <span className="kicker">Accent · {color}</span>
        <div className="srow palette">
          {colors.map((c) => (
            <button
              key={c}
              style={{ background: c }}
              className="swatch"
              aria-label={c}
              aria-pressed={color === c}
              onClick={() => {
                tint(c);
                if (accent)
                  commit(html.replace("--accent:" + accent, "--accent:" + c));
              }}
            />
          ))}
        </div>
        <div className="spacer" />
        <small>
          {mode === "sample"
            ? "Set a headline for the selected design."
            : "Describe your changes to the current page."}
        </small>
        <form onSubmit={send}>
          <textarea
            value={q}
            aria-label="Design prompt"
            onChange={(e) => type(e.target.value)}
            required
            placeholder={
              mode === "sample"
                ? headline || "Your headline…"
                : "Describe a page…"
            }
          />
          <button className="solid" disabled={!q.trim()}>
            Generate <ArrowUp />
          </button>
        </form>
      </div>
      <div className="codePane">
        <div className="srow topLine">
          <button
            title="Desktop"
            aria-pressed={!mobile}
            onClick={() => {
              size(false);
              set(false);
            }}
          >
            <Monitor />
          </button>
          <button
            title="Mobile"
            aria-pressed={mobile}
            onClick={() => {
              size(true);
              set(false);
            }}
          >
            <Smartphone />
          </button>
          <button
            title="Undo"
            disabled={versions.length < 2}
            onClick={() => {
              redo([html, ...future]);
              save(versions.slice(1));
            }}
          >
            <Undo2 />
          </button>
          <button
            title="Redo"
            disabled={!future.length}
            onClick={() => {
              save([future[0], ...versions]);
              redo(future.slice(1));
            }}
          >
            <Redo2 />
          </button>
          <div className="spacer" />
          <button onClick={() => set(!code)}>
            {code ? <Eye /> : <Code2 />}
            {code ? "Preview" : "HTML"}
          </button>
          <CopyText value={html} />
          <Save text={html} file="index.html" />
        </div>
        {code ? (
          <textarea
            aria-label="HTML"
            spellCheck={false}
            className="codeInput"
            value={html}
            onBlur={() => (editing.current = false)}
            onChange={(e) => {
              if (editing.current) save([e.target.value, ...versions.slice(1)]);
              else commit(e.target.value);
              editing.current = true;
            }}
          />
        ) : (
          <div className="artboard">
            <iframe
              title="Isolated page preview"
              sandbox=""
              referrerPolicy="no-referrer"
              style={{ maxWidth: mobile ? 340 : "100%" }}
              srcDoc={
                "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none';style-src 'unsafe-inline';img-src data:;base-uri 'none';form-action 'none'\">" +
                html.replace(/<meta[^>]*http-equiv[^>]*>/gi, "")
              }
            />
          </div>
        )}
        <div className="srow status">
          HTML + CSS
          <div className="spacer" />
          <Meter
            className="versionMeter"
            value={versions.length}
            max={Math.max(1, versions.length + future.length)}
            hot
          />
          {versions.length} of {versions.length + future.length} versions
        </div>
      </div>
    </div>
  );
}
