"use client";
import React, { useState, useEffect, useRef } from "react";

export default function ParticleSphere({ color = "#2fe6a7" } = {}) {
  const [v, set] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let frame;
    const c = ref.current,
      g = c.getContext("2d");
    let active = true;
    const observer = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
    });
    observer.observe(c);
    function draw(t) {
      frame = requestAnimationFrame(draw);
      if (!active) return;
      g.clearRect(0, 0, 480, 480);
      for (let i = 0; i < 3900; i++) {
        let y = 1 - i / 1950,
          a = i * 2.39996 + t * 0.00023,
          r = Math.sqrt(1 - y * y),
          x = r * Math.cos(a),
          z = r * Math.sin(a),
          m =
            174 +
            21 * Math.sin(11 * y + t * 0.001 + z * 4) +
            4 * Math.cos(i * 7);
        g.fillStyle = i % 4 ? color : "#e2faff";
        g.globalAlpha = 0.28 + 0.7 * (1 - Math.abs(z));
        g.fillRect(240 + m * x, 240 + m * y, 2.1, 2.1);
      }
    }
    draw(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      cancelAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [color]);
  return (
    <div className="f-particle-sphere">
      <style>{`
.f-particle-sphere { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-particle-sphere * { box-sizing:border-box}
 .f-particle-sphere :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-particle-sphere button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-particle-sphere button:active { scale:.96}
 .f-particle-sphere { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-particle-sphere :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-particle-sphere button:disabled { opacity:.48; cursor:default}
.f-particle-sphere { --acc:#2fe6a7}
.f-particle-sphere canvas { width:238px; max-width:100%; filter:drop-shadow(0 0 13px #215aff); background:radial-gradient(circle,#142cca33,transparent 67%)}
.f-particle-sphere canvas { filter:none; transform:rotate(-22deg)}
 @media(prefers-reduced-motion:reduce) { .f-particle-sphere,.f-particle-sphere * { animation:none!important; transition:none!important}
}

`}</style>
      <canvas
        ref={ref}
        width="480"
        height="480"
        aria-label="Rotating particle sphere"
      />
    </div>
  );
}
