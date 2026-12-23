import React, { useId } from "react";

/*
 * The SVG twin of the raymarched tangerine. Everything is placed in the same
 * 3D space as Fruit.jsx (units of R, Y up, azimuth 0 facing the viewer) and
 * flattened with project(), so the two artworks can crossfade.
 *
 * All geometry is static and computed once when the module loads.
 */

const RADIUS = 245;
const CENTER_X = 500;
const CENTER_Y = 525;
const SLOT = 36;
const HALF = 17;

const rad = (deg) => (deg * Math.PI) / 180;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const round = (n) => Math.round(n * 10) / 10;
const pt = ([x, y]) => `${round(x)} ${round(y)}`;
const range = (n) => Array.from({ length: n }, (_, i) => i);

function project(x, y, z) {
  return [
    CENTER_X + RADIUS * x,
    CENTER_Y - RADIUS * (0.79 * y - 0.62 * z),
  ];
}

const polar = (az, r, y) =>
  project(r * Math.sin(rad(az)), y, r * Math.cos(rad(az)));

function mix(a, b, t) {
  const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return (
    "#" +
    [0, 1, 2]
      .map((i) =>
        Math.round(channel(a, i) + (channel(b, i) - channel(a, i)) * t)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/* ---------- path helpers ---------- */

const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// Closed curve through the edge midpoints: rounds corners, never overshoots.
function smoothClosed(points) {
  const n = points.length;
  let d = `M${pt(mid(points[n - 1], points[0]))}`;
  points.forEach((p, i) => {
    d += `Q${pt(p)} ${pt(mid(p, points[(i + 1) % n]))}`;
  });
  return `${d}Z`;
}

function smoothOpen(points) {
  let d = `M${pt(points[0])}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const end =
      i === points.length - 2 ? points[i + 1] : mid(points[i], points[i + 1]);
    d += `Q${pt(points[i])} ${pt(end)}`;
  }
  return d;
}

// Evenly spaced points around a closed polygon.
function resample(points, count) {
  const n = points.length;
  const lengths = points.map((p, i) => {
    const q = points[(i + 1) % n];
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  const step = lengths.reduce((sum, l) => sum + l, 0) / count;
  const out = [];
  let edge = 0;
  let before = 0;
  for (let i = 0; i < count; i += 1) {
    const target = i * step;
    while (edge < n - 1 && before + lengths[edge] < target) {
      before += lengths[edge];
      edge += 1;
    }
    const t = lengths[edge] ? (target - before) / lengths[edge] : 0;
    const p = points[edge];
    const q = points[(edge + 1) % n];
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
  }
  return out;
}

function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const chain = (list) => {
    const out = [];
    list.forEach((p) => {
      while (
        out.length > 1 &&
        cross(out[out.length - 2], out[out.length - 1], p) <= 0
      )
        out.pop();
      out.push(p);
    });
    out.pop();
    return out;
  };
  return [...chain(sorted), ...chain(sorted.reverse())];
}

// A pointed sliver from a to b that bends through m.
function lens(a, m, b, width) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = (-(b[1] - a[1]) / length) * width;
  const ny = ((b[0] - a[0]) / length) * width;
  const cx = 2 * m[0] - (a[0] + b[0]) / 2;
  const cy = 2 * m[1] - (a[1] + b[1]) / 2;
  return `M${pt(a)}Q${pt([cx + nx, cy + ny])} ${pt(b)}Q${pt([cx - nx, cy - ny])} ${pt(a)}Z`;
}

/* ---------- flesh ---------- */

// Flesh profile by latitude: a squashed sphere with a dimple at each pole.
function flesh(lat, depth = 1) {
  const s = Math.sin(rad(lat));
  const r = 0.09 + 0.83 * Math.max(0, Math.cos(rad(lat))) ** 0.85;
  const y = 0.81 * s - 0.07 * Math.sign(s) * Math.abs(s) ** 12;
  return [r * depth, y * depth];
}

// Point on a segment's rounded back. across runs -1..1 between membranes.
function onBack(az, across, lat) {
  const [r, y] = flesh(lat);
  return polar(az + across * HALF, r * (1 - 0.06 * across ** 4), y);
}

function onFace(az, side, lat, depth) {
  const [r, y] = flesh(lat, depth);
  return polar(az + side * HALF, r, y);
}

function buildSegment(slot) {
  const az = slot * SLOT;
  const facing = Math.cos(rad(az));

  // Convex in space, so the outline is the hull of the projected surface.
  const cloud = [];
  range(7).forEach((i) =>
    range(33).forEach((j) =>
      cloud.push(onBack(az, i / 3 - 1, -88 + j * 5.5)),
    ),
  );
  cloud.push(polar(az, 0.05, 0.68), polar(az, 0.05, -0.68));
  const outline = smoothClosed(resample(hull(cloud), 34));

  // Cut faces that turn towards the viewer.
  const sides = [];
  if (Math.sin(rad(az + HALF)) < -0.01) sides.push(1);
  if (Math.sin(rad(az - HALF)) > 0.01) sides.push(-1);
  const faces = sides
    .map((side) =>
      smoothClosed(
        resample(
          [
            ...range(31).map((j) => onFace(az, side, -86 + j * (172 / 30), 0.965)),
            polar(az + side * HALF, 0.07, 0.62),
            polar(az + side * HALF, 0.07, -0.62),
          ],
          30,
        ),
      ),
    )
    .join("");

  // Lowest latitude on the back that still faces the camera.
  const horizon = (Math.atan(-1.126 * facing) * 180) / Math.PI;

  let light = "";
  let dark = "";
  [66, 45, 21, -5].forEach((lat, row) =>
    [-0.6, 0.02, 0.62].forEach((column, i) => {
      const jitter = 3 * Math.sin(slot * 2.3 + row * 1.7 + i * 2.9);
      const top = lat + 10 + jitter;
      const bottom = lat - 9 + jitter;
      if (bottom < horizon + 4) return;
      const lean = column + (row % 2 ? 0.13 : -0.13);
      const spine = [
        onBack(az, lean * 0.72, top),
        onBack(az, lean * 0.9, (top + bottom) / 2),
        onBack(az, lean, bottom),
      ];
      const width = 4.6 + 1.3 * Math.sin(slot + row * 2 + i);
      light += lens(...spine, width);
      dark += lens(...spine.map(([x, y]) => [x + 4, y + 3]), width);
    }),
  );
  sides.forEach((side) =>
    range(6).forEach((i) => {
      const lat = -46 + i * 23 + 3 * Math.sin(slot + i * 2.1);
      const inner = 0.34 + 0.06 * Math.sin(slot * 1.3 + i * 2.7);
      const spine = [
        onFace(az, side, lat * 0.94, inner),
        onFace(az, side, lat + 2, 0.62),
        onFace(az, side, lat, 0.88),
      ];
      light += lens(...spine, 5.5);
      dark += lens(...spine.map(([x, y]) => [x + 2, y + 5]), 5);
    }),
  );

  // Pith threads clinging to the back, starting at the core.
  const threads = [-0.42, 0.3]
    .map((column, i) => {
      const end = Math.max(horizon + 6, 34 + 14 * Math.sin(slot * 1.9 + i * 2));
      return smoothOpen(
        range(5).map((j) =>
          onBack(
            az,
            column * (0.6 + j * 0.13) + 0.1 * Math.sin(j * 1.8 + slot + i),
            86 + ((end - 86) * j) / 4,
          ),
        ),
      );
    })
    .join("");

  const wetStart = clamp(horizon + 9, 22, 60);
  const wet =
    lens(
      onBack(az, -0.46, wetStart + 25),
      onBack(az, -0.5, wetStart + 12),
      onBack(az, -0.45, wetStart),
      6.5,
    ) +
    (horizon < 5
      ? lens(
          onBack(az, -0.42, 13),
          onBack(az, -0.42, 10),
          onBack(az, -0.4, 7),
          4,
        )
      : "");

  // Key light arrives from the upper left front.
  const lit = clamp(
    0.5 + (Math.sin(rad(az)) * -0.55 + facing * 0.5) / 1.486,
    0,
    1,
  );
  const [lightX, lightY] = onBack(az, -0.35, clamp(horizon + 14, 42, 66));

  // Pulled 0.38R outward along the azimuth and 0.06R up.
  const [pulledX, pulledY] = polar(az, 0.38, 0.06);

  return {
    slot,
    outline,
    faces,
    light,
    dark,
    threads,
    wet,
    lightX: round(lightX),
    lightY: round(lightY),
    stops: [
      [0, mix("#ffb765", "#ffdca6", lit)],
      [0.3, mix("#f8882f", "#ffac55", lit)],
      [0.68, mix("#d9520f", "#f57f26", lit)],
      [1, mix("#8f2c06", "#c4480e", lit)],
    ],
    pull: `translate(${round(pulledX - CENTER_X)}px, ${round(pulledY - CENTER_Y)}px)`,
  };
}

// Farthest from the viewer first. The order never depends on the selection:
// a pulled segment only moves away from its neighbours, so it stays correct.
const BACK_SEGMENTS = [5, 4, 6, 3, 7].map(buildSegment);
const FRONT_SEGMENTS = [2, 8, 1, 9, 0].map(buildSegment);
const SEGMENT_ART = [...BACK_SEGMENTS, ...FRONT_SEGMENTS];

const HOLLOW = (() => {
  const [x, y] = project(0, 0.735, 0);
  const [, floor] = project(0, -0.1, 0);
  return {
    x,
    y: round(y),
    well: `M${x - 27} ${round(y)}Q${x - 15} ${round(y + 60)} ${x} ${round(floor)}Q${x + 15} ${round(y + 60)} ${x + 27} ${round(y)}Z`,
    threads: [
      [-25, -5, -7, 6, 10, -13],
      [-15, 13, 2, 3, 23, 7],
      [-8, -16, 2, 0, 5, 17],
    ]
      .map(
        ([ax, ay, bx, by, cx, cy]) =>
          `M${x + ax} ${round(y + ay)}Q${x + bx} ${round(y + by)} ${x + cx} ${round(y + cy)}`,
      )
      .join(""),
  };
})();

/* ---------- rind ---------- */

const bezier = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

// s runs from the south-pole hinge to the tip; v is the sideways offset.
function onPetal(petal, s, v, drop = 0) {
  const r = bezier(0, 0.55, 1.15, 1.78, s) * petal.length;
  const y =
    bezier(-0.88, -0.9, -0.26, 0.1, s) + petal.cup * Math.abs(v) ** 1.6 - drop;
  const offset = v + petal.bend * s * s;
  const sin = Math.sin(rad(petal.az));
  const cos = Math.cos(rad(petal.az));
  return project(r * sin + offset * cos, y, r * cos - offset * sin);
}

function petalWidth(petal, s) {
  const taper = Math.max(0, Math.sin(Math.PI * s ** 1.15)) ** 0.75;
  return petal.width * taper * (1 + 0.035 * Math.sin(s * 11 + petal.i * 2.1));
}

const belly = (s) => 0.11 * Math.max(0, Math.sin(Math.PI * s)) ** 0.7;

// Width of the orange lip that rolls over the pith, as a share of the petal.
const lipShare = (petal, s, side) =>
  0.1 + 0.045 * Math.sin(s * 5 + petal.i * 1.9 + side * 1.3) + 0.12 * s ** 5;

function buildPetal(az, i) {
  const petal = {
    i,
    az,
    // The back petal carries the stem, so it keeps the exact shared length.
    length: az === 180 ? 1 : 1 + 0.025 * Math.sin(i * 2.4 + 1),
    width: 0.6 * (1 + 0.06 * Math.cos(i * 1.7)),
    cup: 0.24 + 0.05 * Math.sin(i * 2.6),
    bend: az === 180 ? 0 : 0.09 * Math.sin(i * 1.9 + 0.6),
  };
  const steps = range(19).map((n) => n / 18);
  const loop = (at) => [
    ...steps.map((s) => at(s, -1)),
    ...steps
      .slice(1, -1)
      .reverse()
      .map((s) => at(s, 1)),
  ];

  const rim = smoothClosed(
    loop((s, side) => onPetal(petal, s, side * petalWidth(petal, s))),
  );
  const under = smoothClosed(
    loop((s, side) =>
      onPetal(petal, s, side * petalWidth(petal, s), belly(s)),
    ),
  );
  const pith = smoothClosed(
    loop((s, side) =>
      onPetal(
        petal,
        s * 0.935,
        side * petalWidth(petal, s) * (1 - lipShare(petal, s, side)),
      ),
    ),
  );

  const edgeAt = (s, side) => onPetal(petal, s, side * petalWidth(petal, s));
  const lower = edgeAt(0.5, 1)[1] > edgeAt(0.5, -1)[1] ? 1 : -1;

  // Pores sit on the lip, and on the outer skin below the lower edge.
  let pores = "";
  const dot = (p) => {
    pores += `M${pt(p)}h.1`;
  };
  range(22).forEach((n) => {
    const s = 0.2 + (n / 21) * 0.74;
    [-1, 1].forEach((side) => {
      const inset =
        lipShare(petal, s, side) * (0.42 + 0.22 * Math.sin(n * 2.4 + side));
      dot(onPetal(petal, s, side * petalWidth(petal, s) * (1 - inset)));
    });
    if (az !== 180)
      dot(
        onPetal(
          petal,
          s,
          lower * petalWidth(petal, s) * 0.985,
          belly(s) * (0.5 + 0.28 * Math.sin(n * 2.7)),
        ),
      );
  });

  const fibres = range(13)
    .map((n) => {
      const track = (n / 12) * 1.5 - 0.75;
      const from = 0.34 + 0.07 * Math.sin(n * 2.2 + i);
      const to = 0.8 + 0.08 * Math.sin(n * 1.6 + i * 2);
      return smoothOpen(
        range(5).map((j) => {
          const s = from + ((to - from) * j) / 4;
          const drift = 0.05 * Math.sin(j * 2.1 + n * 1.4 + i);
          return onPetal(petal, s, (track + drift) * petalWidth(petal, s));
        }),
      );
    })
    .join("");

  // Glint along the rolled lip.
  const glint = [-1, 1]
    .map((side) =>
      smoothOpen(
        range(11).map((n) => {
          const s = 0.4 + n * 0.053;
          return onPetal(
            petal,
            s,
            side * petalWidth(petal, s) * (1 - lipShare(petal, s, side) * 0.45),
          );
        }),
      ),
    )
    .join("");

  // Cup shading runs across the petal, starting at the edge nearest the key.
  const ends = [edgeAt(0.6, -1), edgeAt(0.6, 1)].sort(
    (a, b) => a[0] + a[1] - b[0] - b[1],
  );

  return {
    i,
    skin: rim + under,
    pith,
    pores,
    fibres,
    glint,
    cool: az === 108,
    from: ends[0].map(round),
    to: ends[1].map(round),
  };
}

// Back to front. In this projection no front petal edge crosses the flesh, so
// the whole rind can sit behind the segments.
const PETALS = [180, 108, 252, 36, 324].map(buildPetal);

/* ---------- stem and leaf, riding the back petal's tip ---------- */

const STEM = smoothOpen([
  project(0, 0.09, -1.74),
  project(0.01, 0.2, -1.8),
  project(-0.03, 0.32, -1.86),
]);

const LEAF = (() => {
  const controls = [
    [0, 0.2, -1.82],
    [0.14, 0.52, -1.99],
    [0.54, 0.6, -1.95],
    [0.88, 0.3, -1.8],
  ].map((p) => project(...p));
  const axis = (t) =>
    [0, 1].map((k) => bezier(...controls.map((p) => p[k]), t));
  const offset = (t, amount) => {
    const a = axis(Math.max(0, t - 0.01));
    const b = axis(Math.min(1, t + 0.01));
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [x, y] = axis(t);
    return [
      x + ((b[1] - a[1]) / length) * amount,
      y - ((b[0] - a[0]) / length) * amount,
    ];
  };
  const breadth = (t) => 43 * Math.max(0, Math.sin(Math.PI * t ** 0.85)) ** 0.9;
  const steps = range(15).map((n) => n / 14);
  const upper = steps.map((t) => offset(t, breadth(t)));
  const lower = steps.map((t) => offset(t, -breadth(t) * 0.86));
  const spine = steps.map(axis);
  return {
    shape: smoothClosed([...upper, ...lower.slice(1, -1).reverse()]),
    shade: smoothClosed([...spine, ...lower.slice(1, -1).reverse()]),
    midrib: smoothOpen(spine),
    edge: smoothOpen(upper.slice(1, 14)),
    veins: [0.2, 0.36, 0.52, 0.68]
      .map((t) =>
        [1, -0.86]
          .map((side) =>
            smoothOpen([
              axis(t),
              offset(t + 0.07, side * breadth(t) * 0.42),
              offset(t + 0.17, side * breadth(t + 0.17) * 0.82),
            ]),
          )
          .join(""),
      )
      .join(""),
  };
})();

/* ---------- component ---------- */

const STYLE = `
.tl-still .tl-still-segment { transition: transform 600ms cubic-bezier(.2,.8,.2,1); }
.tl-still .tl-still-lit { transition: opacity 600ms cubic-bezier(.2,.8,.2,1); }
@media (prefers-reduced-motion: reduce) {
  .tl-still .tl-still-segment, .tl-still .tl-still-lit { transition: none; }
}
`;

function normalise(selected) {
  const n = Math.trunc(Number(selected));
  return Number.isFinite(n) ? ((n % 10) + 10) % 10 : 0;
}

function Stops({ list }) {
  return list.map(([offset, color, opacity = 1]) => (
    <stop
      key={offset}
      offset={offset}
      style={{ stopColor: color, stopOpacity: opacity }}
    />
  ));
}

function Segment({ art, active, url }) {
  const lit = { opacity: active ? 1 : 0 };
  return (
    <g
      className="tl-still-segment"
      style={{ transform: active ? art.pull : "translate(0px, 0px)" }}
    >
      <path
        className="tl-still-lit"
        d={art.outline}
        transform="translate(5 13)"
        fill="#2a0d02"
        fillOpacity=".5"
        style={lit}
      />
      <path
        d={art.outline}
        fill={url(`flesh${art.slot}`)}
        stroke="#ffe0b8"
        strokeOpacity=".72"
        strokeWidth="2.4"
      />
      {art.faces && (
        <path
          d={art.faces}
          fill={url("face")}
          stroke="#ffe9cf"
          strokeOpacity=".7"
          strokeWidth="2"
        />
      )}
      <path d={art.outline} fill={url("volume")} />
      <path
        className="tl-still-lit"
        d={art.outline}
        fill={url("lit")}
        stroke="#fff0d8"
        strokeWidth="3"
        style={lit}
      />
      <path d={art.dark} fill="#b93c08" fillOpacity=".26" />
      <path d={art.light} fill="#ffe3b3" fillOpacity=".42" />
      <path
        d={art.threads}
        fill="none"
        stroke="#fff0da"
        strokeOpacity=".5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d={art.wet} fill="#fffaf0" fillOpacity=".85" />
    </g>
  );
}

export default function FruitStill({ selected = 0, className = "" }) {
  const prefix = `tl-still-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}-`;
  const id = (name) => prefix + name;
  const url = (name) => `url(#${prefix}${name})`;
  const current = normalise(selected);
  const segment = (art) => (
    <Segment
      key={art.slot}
      art={art}
      active={art.slot === current}
      url={url}
    />
  );

  return (
    <svg
      className={`tl-still ${className}`.trim()}
      viewBox="0 0 1000 1000"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block", pointerEvents: "none" }}
    >
      <style>{STYLE}</style>
      <defs>
        <radialGradient id={id("glow")}>
          <Stops
            list={[
              [0, "var(--tl-peel, #ff6a1f)", 0.42],
              [0.45, "var(--tl-peel, #ff6a1f)", 0.2],
              [0.75, "var(--tl-peel, #ff6a1f)", 0.05],
              [1, "var(--tl-peel, #ff6a1f)", 0],
            ]}
          />
        </radialGradient>
        <radialGradient id={id("contact")}>
          <Stops
            list={[
              [0, "#1f0902", 0.85],
              [0.68, "#2a0d02", 0.62],
              [1, "#2a0d02", 0],
            ]}
          />
        </radialGradient>
        <linearGradient
          id={id("skin")}
          gradientUnits="userSpaceOnUse"
          x1="150"
          y1="240"
          x2="800"
          y2="880"
        >
          <Stops
            list={[
              [0, "#ffa351"],
              [0.45, "var(--tl-peel, #ff6a1f)"],
              [1, "#b93a09"],
            ]}
          />
        </linearGradient>
        <radialGradient
          id={id("pith")}
          gradientUnits="userSpaceOnUse"
          cx="500"
          cy="600"
          r="420"
        >
          <Stops
            list={[
              [0.3, "#a9571f"],
              [0.5, "#e8aa6b"],
              [0.72, "#ffe0b8"],
              [1, "#fff1de"],
            ]}
          />
        </radialGradient>
        {PETALS.map((petal) => (
          <linearGradient
            key={petal.i}
            id={id(`cup${petal.i}`)}
            gradientUnits="userSpaceOnUse"
            x1={petal.from[0]}
            y1={petal.from[1]}
            x2={petal.to[0]}
            y2={petal.to[1]}
          >
            <Stops
              list={[
                [0, "#fff8ea", 0.6],
                [0.32, "#ffe9cf", 0],
                [0.7, "#a34d18", 0.3],
                [1, "#ffb878", 0.12],
              ]}
            />
          </linearGradient>
        ))}
        {SEGMENT_ART.map((art) => (
          <radialGradient
            key={art.slot}
            id={id(`flesh${art.slot}`)}
            gradientUnits="userSpaceOnUse"
            cx={art.lightX}
            cy={art.lightY}
            r="265"
          >
            <Stops list={art.stops} />
          </radialGradient>
        ))}
        <radialGradient
          id={id("face")}
          gradientUnits="userSpaceOnUse"
          cx="500"
          cy="510"
          r="232"
        >
          <Stops
            list={[
              [0, "#ffe0ae"],
              [0.45, "#ffa84e"],
              [1, "#ee6c1b"],
            ]}
          />
        </radialGradient>
        <radialGradient id={id("volume")} cx=".42" cy=".36" r=".68">
          <Stops
            list={[
              [0.45, "#8a2905", 0],
              [1, "#8a2905", 0.5],
            ]}
          />
        </radialGradient>
        <radialGradient id={id("lit")} cx=".45" cy=".35" r=".75">
          <Stops
            list={[
              [0, "#fff0cb", 0.72],
              [0.5, "var(--tl-glow, #ffc27a)", 0.5],
              [1, "var(--tl-flesh, #ff9a3d)", 0.38],
            ]}
          />
        </radialGradient>
        <linearGradient id={id("leaf")} x1="0" y1="0" x2=".9" y2="1">
          <Stops
            list={[
              [0, "#c3e49a"],
              [0.45, "var(--tl-leaf, #8fbf6a)"],
              [1, "#3f6f36"],
            ]}
          />
        </linearGradient>
      </defs>

      <ellipse cx="500" cy="680" rx="480" ry="270" fill={url("glow")} />

      {PETALS.map((petal) => (
        <g key={petal.i}>
          <path d={petal.skin} fill={url("skin")} />
          <path
            d={petal.pith}
            fill={url("pith")}
            stroke="#c4581a"
            strokeOpacity=".5"
            strokeWidth="2"
          />
          <path d={petal.pith} fill={url(`cup${petal.i}`)} />
          <path
            d={petal.fibres}
            fill="none"
            stroke="#c98548"
            strokeOpacity=".34"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d={petal.pores}
            fill="none"
            stroke="#9c2f06"
            strokeOpacity=".5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={petal.glint}
            fill="none"
            stroke={petal.cool ? "#dbe6ff" : "#ffd3a1"}
            strokeOpacity=".62"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      ))}

      <g>
        <path
          d={STEM}
          fill="none"
          stroke="#4c6a31"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d={STEM}
          fill="none"
          stroke="#a9c67c"
          strokeWidth="5"
          strokeLinecap="round"
          transform="translate(-4 0)"
        />
        <path d={LEAF.shape} fill={url("leaf")} />
        <path d={LEAF.shade} fill="#234a24" fillOpacity=".34" />
        <path
          d={LEAF.veins}
          fill="none"
          stroke="#e2f3c4"
          strokeOpacity=".36"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d={LEAF.midrib}
          fill="none"
          stroke="#e6f5c9"
          strokeOpacity=".8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d={LEAF.edge}
          fill="none"
          stroke="#eefbd4"
          strokeOpacity=".75"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      <ellipse cx="506" cy="592" rx="292" ry="206" fill={url("contact")} />

      {BACK_SEGMENTS.map(segment)}

      <g>
        <path d={HOLLOW.well} fill="#5a1b04" fillOpacity=".8" />
        <ellipse cx={HOLLOW.x} cy={HOLLOW.y} rx="29" ry="18" fill="#3a1103" />
        <path
          d={HOLLOW.threads}
          fill="none"
          stroke="var(--tl-pith, #ffe9cf)"
          strokeOpacity=".7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {FRONT_SEGMENTS.map(segment)}
    </svg>
  );
}
