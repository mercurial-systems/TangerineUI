"use client";
import React, { useState, useEffect, useRef } from "react";

export default function CipherReveal({ text = "TANGERINE" } = {}) {
  const [v, set] = useState(text),
    ref = useRef();
  function play() {
    clearInterval(ref.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(text);
      return;
    }
    let n = 0;
    const glyphs = "01@#X%*+=?</>";
    ref.current = setInterval(() => {
      n += 0.45;
      set(
        Array.from(text, (ch, i) =>
          i < n || ch === " "
            ? ch
            : glyphs[Math.floor(Math.random() * glyphs.length)],
        ).join(""),
      );
      if (n >= text.length) clearInterval(ref.current);
    }, 36);
  }
  useEffect(() => {
    play();
    return () => clearInterval(ref.current);
  }, [text]);
  return (
    <div className="f-cipher-reveal">
      <style>{`
.f-cipher-reveal { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-cipher-reveal * { box-sizing:border-box}
 .f-cipher-reveal :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-cipher-reveal button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-cipher-reveal button:active { scale:.96}
 .f-cipher-reveal { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-cipher-reveal :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-cipher-reveal button:disabled { opacity:.48; cursor:default}
.f-cipher-reveal { --acc:#b7a3ff}
.f-cipher-reveal { max-width:95%; line-height:1.08; text-align:center}
.f-cipher-reveal strong { font:520 clamp(30px,6vw,51px)/1.12 "Inter Variable",system-ui; letter-spacing:-.068em; overflow-wrap:anywhere; max-width:100%}
.f-cipher-reveal button { font:600 32px monospace; letter-spacing:.025em; color:#82ffbe; text-shadow:0 0 18px #67ffbe55}
.f-cipher-reveal { color:var(--tangerine-ink,inherit)}
.f-cipher-reveal button { font:600 29px var(--mono); letter-spacing:.02em; color:var(--acc); text-shadow:none; border-bottom:1px dashed #b7a3ff66; padding:9px}
 @media(prefers-reduced-motion:reduce) { .f-cipher-reveal,.f-cipher-reveal * { animation:none!important; transition:none!important}
}

`}</style>
      <button
        onPointerEnter={play}
        onFocus={play}
        onClick={play}
        aria-label={text}
      >
        {v}
      </button>
    </div>
  );
}
