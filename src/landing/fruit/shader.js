// Raymarched tangerine. Units: whole-fruit radius = 1, Y along the stem,
// azimuth 0 = +Z (towards the camera), positive azimuth = +X (screen right).
// All vectors arrive in the fruit's own space, so tilting it only moves the
// camera and the lights.

export const vertex = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const fragment = `
precision highp float;

uniform vec2 uCentre;     // origin in device pixels, from bottom left
uniform float uPix;       // world units per device pixel at the origin
uniform vec3 uCam, uRight, uUp, uFwd;
uniform vec3 uKey, uRim, uBack;
uniform vec2 uBound;      // bounding radius, top of the bounding slab
uniform float uOpen;
uniform vec4 uArc;        // 1 / radius, radius, length, lateral cup
uniform float uOblate, uSpin;
uniform float uPull[10];
uniform vec3 uTip, uStem, uLeafD, uLeafM, uLeafS;

const float PI = 3.14159265;
const float SEG = 0.62831853;
const float PET = 1.25663706;
const float C18 = 0.95105652, S18 = 0.30901699;
const float C36 = 0.80901699, S36 = 0.58778525;

float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return max(a, b) + h * h * k * 0.25;
}

/* ---------- distance field ---------- */

float segment(float u, float w, float y, float pull) {
  u -= pull * 0.38;
  y -= pull * 0.06;
  float body = (length(vec3(u, w, y / 0.88)) - 0.92) * 0.9;
  float wedge = w * C18 - u * S18 + 0.012;
  return smax(smax(body, wedge, 0.16), 0.09 - u, 0.05);
}

float segmentId(float i) { return i - 10.0 * floor((i + 0.5) / 10.0); }

float flesh(vec3 p, float a, float r) {
  float al = a - uSpin;
  float i = floor(al / SEG + 0.5);
  al -= i * SEG;
  float u = r * cos(al), w = r * sin(al);
  float ia = segmentId(i);
  float ib = segmentId(i + (w < 0.0 ? -1.0 : 1.0));
  w = abs(w);
  float pa = 0.0, pb = 0.0;
  for (int k = 0; k < 10; k++) {
    float f = float(k);
    pa += uPull[k] * step(abs(f - ia), 0.5);
    pb += uPull[k] * step(abs(f - ib), 0.5);
  }
  float d = segment(u, w, p.y, pa);
  // Unpulled neighbours are mirror images, so they never need a second look.
  if (pa + pb > 0.001) {
    d = min(d, segment(u * C36 + w * S36, abs(w * C36 - u * S36), p.y, pb));
  }
  return d;
}

float petalWidth(float s) {
  float len = PI + (2.2 - PI) * uOpen;
  float x = clamp((s - 0.6) / (len - 0.6), 0.0, 1.6);
  float taper = 1.0 - smoothstep(0.0, 0.4, uOpen) * x * sqrt(x);
  float shut = 1.0 - smoothstep(0.0, 0.15, uOpen);
  return S36 * sin(min(s, len)) * taper * (1.0 + 0.08 * shut) + 0.02 * shut;
}

// Meridian-plane coordinates of a petal: arc angle, and signed height over
// the outer skin.
vec2 petalPlane(float r, float b, float y) {
  float w = r * sin(b);
  vec2 q = vec2(mix(r, r * cos(b), uOpen), y / uOblate + 1.0 - uArc.y);
  // q.x is never negative. Two-argument atan breaks on some GPUs when q.y is 0,
  // which left stray specks where rays enter the bounding slab.
  float th = PI * 0.5 + atan(q.y / max(q.x, 0.00001));
  float m = PI - th;
  float dimple = 0.06 * (1.0 - uOpen) * exp(-m * m * 16.0);
  return vec2(th, length(q) - uArc.y + uArc.w * w * w + dimple);
}

float rind(vec3 p, float a, float r) {
  float b = a - (floor(a / PET) + 0.5) * PET;
  vec2 q = petalPlane(r, b, p.y);
  float s = q.x * uArc.y;
  float edge = max((abs(r * sin(b)) - petalWidth(s)) * 0.72, s - uArc.z);
  return smax(abs(q.y + 0.03) - 0.026, edge, 0.03) * 0.8 * uOblate;
}

float stemDist(vec3 q) {
  float h = clamp(dot(q, uStem), -0.04, 0.15);
  return length(q - uStem * h) - 0.032 - 0.05 * (1.0 - smoothstep(-0.03, 0.05, h));
}

float leafDist(vec3 q) {
  q -= uStem * 0.06;
  float x = dot(q, uLeafD), b = abs(dot(q, uLeafS));
  float c = dot(q, uLeafM) + 0.45 * x * x - 0.2 * b;
  float t = clamp(x / 0.6, 0.0, 1.0);
  float hw = 0.64 * t * (1.0 - t) * (1.25 - 0.5 * t);
  float over = max(-x, x - 0.6);
  return (length(max(vec3(b - hw, abs(c) - 0.004, over), 0.0)) - 0.008) * 0.75;
}

vec3 parts(vec3 p) {
  float a = atan(p.x, p.z), r = length(p.xz);
  float f = length(p) - 1.36;
  if (f < 0.15) f = uOpen < 0.02 ? 9.0 : flesh(p, a, r);
  vec3 q = p - uTip;
  float g = length(q) - 0.78;
  if (g < 0.1) g = min(stemDist(q), leafDist(q));
  return vec3(rind(p, a, r), f, g);
}

float map(vec3 p) {
  vec3 d = parts(p);
  return min(d.x, min(d.y, d.z));
}

vec3 normalAt(vec3 p, float e) {
  vec3 n = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    vec3 k = i == 0 ? vec3(1.0, -1.0, -1.0)
           : i == 1 ? vec3(-1.0, -1.0, 1.0)
           : i == 2 ? vec3(-1.0, 1.0, -1.0)
           : vec3(1.0);
    n += k * map(p + k * e);
  }
  return normalize(n);
}

/* ---------- texture ---------- */

vec3 hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash3(vec3(i, 1.0)).x;
  float b = hash3(vec3(i + vec2(1.0, 0.0), 1.0)).x;
  float c = hash3(vec3(i + vec2(0.0, 1.0), 1.0)).x;
  float d = hash3(vec3(i + vec2(1.0, 1.0), 1.0)).x;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Returns distance to the nearest cell centre and to its wall.
vec2 cells(vec3 x, out vec3 away) {
  vec3 base = floor(x - 0.5);
  float f1 = 9.0, f2 = 9.0;
  away = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float f = float(i);
    vec3 c = base + vec3(mod(f, 2.0), mod(floor(f / 2.0), 2.0), floor(f / 4.0));
    vec3 d = c + 0.5 + (hash3(c) - 0.5) * 0.7 - x;
    float dd = dot(d, d);
    if (dd < f1) { f2 = f1; f1 = dd; away = -d; }
    else if (dd < f2) { f2 = dd; }
  }
  f1 = sqrt(f1);
  away /= max(f1, 0.001);
  return vec2(f1, sqrt(f2) - f1);
}

// A studio softbox overhead plus a slim cool strip behind.
vec3 studio(vec3 r) {
  vec3 ku = normalize(cross(uKey, vec3(0.0, 1.0, 0.0)));
  vec3 kv = cross(ku, uKey);
  float k = dot(r, uKey);
  float inv = 1.0 / max(k, 0.1);
  float box = (1.0 - smoothstep(0.28, 0.42, abs(dot(r, ku) * inv)))
            * (1.0 - smoothstep(0.42, 0.58, abs(dot(r, kv) * inv)))
            * step(0.0, k);
  float strip = pow(max(dot(r, uRim), 0.0), 24.0);
  return vec3(1.0, 0.93, 0.82) * box * 4.0
       + vec3(0.6, 0.75, 1.0) * strip * 2.0
       + vec3(0.16, 0.12, 0.1) * (0.5 + 0.5 * dot(r, uUp));
}

/* ---------- shading ---------- */

vec3 shade(vec3 p, vec3 rd, float px) {
  vec3 n = normalAt(p, max(0.0015, px * 0.5));
  n = normalize(n - rd * max(dot(n, rd), 0.0) * 1.02);

  float ao = 1.0, shadow = 1.0, thin = 0.0;
  for (int i = 0; i < 8; i++) {
    float f = float(i);
    if (i < 3) {
      float h = 0.05 + 0.12 * f;
      ao -= 0.3 * clamp(1.0 - map(p + n * h) / (h * 0.75), 0.0, 1.0);
    } else if (i < 6) {
      float h = 0.1 + 0.2 * (f - 3.0);
      shadow = min(shadow, clamp(0.15 + map(p + n * 0.02 + uKey * h) / (h * 0.3), 0.0, 1.0));
    } else {
      float h = 0.07 + 0.13 * (f - 6.0);
      thin += 0.5 * clamp(1.0 + map(p - n * h) / (h * 0.7), 0.0, 1.0);
    }
  }

  vec3 d = parts(p);
  bool isRind = d.x <= d.y && d.x <= d.z;
  bool isFlesh = !isRind && d.y <= d.z;
  float a = atan(p.x, p.z), r = length(p.xz);
  vec3 up = vec3(0.0, 1.0, 0.0);

  // Each material supplies one lookup point and the surface axes it maps to.
  vec3 coord = p * 20.0, dir = vec3(0.0), lat = vec3(0.0);
  vec3 tangent = up, axisT = up, axisW = lat;
  float skin = 0.0, u = 0.0, w = 0.0, s = 0.0, glow = 0.0, id = 0.0, wall = 0.0;

  if (isRind) {
    float pc = (floor(a / PET) + 0.5) * PET;
    float b = a - pc;
    dir = vec3(sin(pc), 0.0, cos(pc));
    lat = vec3(cos(pc), 0.0, -sin(pc));
    vec2 q = petalPlane(r, b, p.y);
    s = q.x * uArc.y;
    w = r * sin(b);
    skin = smoothstep(-0.02, -0.011, q.y);
    tangent = dir * cos(q.x) + up * sin(q.x);
    // Pores live on the closed sphere so they travel with the peel.
    float rs = min(s, 3.13), ss = max(sin(rs), 0.02);
    float ar = pc + asin(clamp(w / ss, -0.98, 0.98));
    coord = vec3(ss * sin(ar), -cos(rs), ss * cos(ar)) * 25.0;
    axisT = vec3(cos(rs) * sin(ar), sin(rs), cos(rs) * cos(ar));
    axisW = vec3(cos(ar), 0.0, -sin(ar));
  } else if (isFlesh) {
    float i = floor((a - uSpin) / SEG + 0.5);
    float c = i * SEG + uSpin;
    id = segmentId(i);
    for (int k = 0; k < 10; k++) glow += uPull[k] * step(abs(float(k) - id), 0.5);
    dir = vec3(sin(c), 0.0, cos(c));
    lat = vec3(cos(c), 0.0, -sin(c));
    vec3 o = dir * glow * 0.38 + up * glow * 0.06;
    u = dot(p - o, dir);
    w = dot(p - o, lat);
    wall = abs(w) * C18 - u * S18;
    // Look slightly below the membrane, along the refracted ray.
    vec3 inside = p - o + refract(rd, n, 0.75) * 0.045;
    vec2 v = vec2(dot(inside, dir), inside.y / 0.88);
    float rho = length(v), phi = atan(v.y, v.x);
    s = phi;
    tangent = -dir * sin(phi) + up * cos(phi);
    coord = vec3(dot(inside, lat) / max(rho, 0.2) * 15.0, phi * 6.5, rho * 4.5) + id * 7.3;
    axisT = vec3(0.0, 1.0, 0.0);
    axisW = vec3(1.0, 0.0, 0.0);
  }

  vec3 away;
  vec2 cell = cells(coord, away);
  vec3 slope = tangent * dot(away, axisT) + lat * dot(away, axisW);
  float detail = smoothstep(2.0, 5.0, 0.04 / px);

  vec3 albedo, through;
  float gloss = 1.0;
  float back = 0.5 + 0.5 * dot(rd, uBack);
  back *= back;

  if (isRind) {
    float pore = (1.0 - smoothstep(0.0, 0.45, cell.x)) * detail;
    float tone = noise(coord.xy * 0.13 + coord.z * 0.1);
    vec3 orange = mix(vec3(1.0, 0.13, 0.01), vec3(1.0, 0.21, 0.018), tone) * (1.0 - 0.28 * pore);
    float fibre = noise(vec2(w * 30.0, s * 5.0)) * 0.6 + noise(vec2(w * 11.0 + 4.0, s * 13.0)) * 0.4;
    vec3 pith = vec3(0.86, 0.62, 0.4) * (0.68 + 0.42 * fibre);
    albedo = mix(pith, orange, skin);
    through = mix(vec3(1.0, 0.42, 0.12) * 0.16, vec3(1.0, 0.2, 0.02) * 0.1, skin) * (0.4 + thin);
    n = normalize(n + slope * pore * (1.0 - pore) * -1.1 * skin);
    gloss = mix(0.12, 0.85, skin);
  } else if (isFlesh) {
    float heart = 1.0 - smoothstep(0.1, 0.65, cell.x);
    float seam = 1.0 - smoothstep(0.0, 0.14, cell.y);
    albedo = mix(vec3(0.9, 0.17, 0.01), vec3(1.0, 0.33, 0.045), heart);
    albedo = mix(albedo, vec3(1.0, 0.52, 0.2), seam * 0.35 * detail);
    float membrane = 0.32 * smoothstep(-0.09, -0.012, wall);
    // Pith threads: thin contours of stretched noise, gathered at the poles.
    float web = abs(noise(vec2(w * 9.0 + id * 7.0, s * 1.8 + id * 3.0)) - 0.5);
    float thread = (1.0 - smoothstep(0.012, 0.05, web)) * smoothstep(0.35, 0.7, noise(vec2(w * 4.0 - id * 5.0, s * 2.5)));
    float tuft = 1.0 - smoothstep(0.1, 0.34, u);
    float pale = clamp(membrane + thread * 0.6 + tuft * 0.55, 0.0, 0.85);
    albedo = mix(albedo, vec3(1.0, 0.72, 0.46), pale);
    through = vec3(1.0, 0.3, 0.035) * (0.22 + 0.85 * thin) * (0.55 + 0.75 * heart) * back * 1.3;
    through *= 1.0 - pale * 0.45;
    through += vec3(1.0, 0.4, 0.075) * glow * (0.12 + 0.35 * thin + 0.14 * heart);
    n = normalize(n + slope * 0.14 * smoothstep(0.1, 0.6, cell.x) * detail);
  } else {
    vec3 q = p - uTip;
    float leaf = step(leafDist(q), stemDist(q));
    q -= uStem * 0.06;
    float x = dot(q, uLeafD), b = abs(dot(q, uLeafS));
    float rib = 1.0 - smoothstep(0.003, 0.012, b);
    float vein = 1.0 - smoothstep(0.0, 0.16, abs(fract((x - b * 0.8) * 13.0) - 0.5));
    vec3 green = mix(vec3(0.09, 0.24, 0.035), vec3(0.3, 0.5, 0.13), clamp(rib + vein * 0.3, 0.0, 1.0));
    albedo = mix(vec3(0.16, 0.2, 0.05), green, leaf);
    through = vec3(0.24, 0.42, 0.04) * leaf * back * 0.5;
    gloss = 0.5;
  }

  float ndv = clamp(-dot(n, rd), 0.0, 1.0);
  float ndl = dot(n, uKey);
  float wrap = isFlesh ? 0.45 : 0.22;
  float diffuse = clamp((ndl + wrap) / (1.0 + wrap), 0.0, 1.0) * mix(shadow, 1.0, isFlesh ? 0.3 : 0.1);
  float sky = 0.55 + 0.45 * dot(n, uUp);
  vec3 col = albedo * (vec3(1.0, 0.9, 0.77) * diffuse * 0.95 + vec3(0.26, 0.2, 0.17) * sky * ao);
  col += through * mix(0.5, 1.0, ao);

  float fres = pow(1.0 - ndv, 5.0);
  float ndh = max(dot(n, normalize(uKey - rd)), 0.0);
  float lit = shadow * smoothstep(0.0, 0.15, ndl);
  col += studio(reflect(rd, n)) * (0.028 + 0.5 * fres) * gloss * mix(0.25, 1.0, ao);
  col += vec3(1.0, 0.95, 0.88) * (pow(ndh, 36.0) * 0.1 + pow(ndh, 260.0) * 0.8) * gloss * lit;
  float rim = pow(1.0 - ndv, 3.0) * clamp(dot(n, uRim) + 0.25, 0.0, 1.0);
  col += vec3(0.5, 0.68, 1.0) * rim * 0.55 * ao;

  // A gentle shoulder keeps saturated orange from drifting to yellow.
  col = 1.0 - exp(-max(col, 0.0) * 1.45);
  return pow(col, vec3(1.0 / 2.2));
}

void main() {
  vec2 f = (gl_FragCoord.xy - uCentre) * uPix;
  vec3 rd = normalize(uFwd * 6.0 + uRight * f.x + uUp * f.y);
  gl_FragColor = vec4(0.0);

  float b = dot(uCam, rd);
  float disc = b * b - dot(uCam, uCam) + uBound.x * uBound.x;
  if (disc < 0.0) return;
  disc = sqrt(disc);
  float t = -b - disc, far = -b + disc;
  if (rd.y < -0.01) {
    t = max(t, (uBound.y - uCam.y) / rd.y);
    far = min(far, (-1.08 - uCam.y) / rd.y);
  }
  if (t >= far) return;

  float cone = uPix / 6.0;
  float nearest = 1000.0, at = t;
  // The closest graze before the ray moved on to something behind it.
  float graze = 1.5, grazeAt = t, last = 1000.0, lastAt = t;
  bool hit = false;
  for (int i = 0; i < 72; i++) {
    float h = map(uCam + rd * t);
    float ratio = h / (cone * t);
    if (ratio < nearest) { nearest = ratio; at = t; }
    if (ratio < 0.5) { hit = true; break; }
    if (ratio > last && last < graze) { graze = last; grazeAt = lastAt; }
    last = ratio;
    lastAt = t;
    t += h * 0.92;
    if (t > far) break;
  }
  float cover = hit ? 1.0 : clamp(1.5 - nearest, 0.0, 1.0);
  if (cover <= 0.0) return;
  vec3 col = shade(uCam + rd * at, rd, cone * at);
  // Soften edges that overlap other parts of the fruit, not only the outline.
  if (hit && graze < 1.5) {
    col = mix(col, shade(uCam + rd * grazeAt, rd, cone * grazeAt), 1.5 - graze);
  }
  gl_FragColor = vec4(col * cover, cover);
}
`;

// Juice: 24 ballistic beads sharing the camera above.
export const dropVertex = `
precision highp float;
attribute vec4 aSeed;
uniform vec2 uRes, uCentre;
uniform float uPix, uAge;
uniform vec3 uCam, uRight, uUp, uFwd;
varying float vFade;

void main() {
  float t = max(uAge - aSeed.w * 0.12, 0.0);
  float side = aSeed.x * 2.0 - 1.0;
  vec3 v = vec3(side * 1.5, 1.5 + aSeed.y * 1.7, 0.5 + aSeed.z * 1.3);
  vec3 p = vec3(side * 0.16, 0.28, 1.0) + v * t + vec3(0.0, -2.9, 0.0) * t * t;
  vec3 q = p - uCam;
  float z = max(dot(q, uFwd), 0.1);
  vec2 f = vec2(dot(q, uRight), dot(q, uUp)) * 6.0 / z;
  gl_Position = vec4((f / uPix + uCentre) / uRes * 2.0 - 1.0, 0.0, 1.0);
  float size = 0.035 + 0.06 * fract(aSeed.w * 7.31 + aSeed.x);
  gl_PointSize = max(size * 6.0 / z / uPix, 2.0);
  vFade = step(0.0001, t) * (1.0 - smoothstep(0.45, 0.78, t));
}
`;

export const dropFragment = `
precision highp float;
varying float vFade;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = length(q);
  float cover = (1.0 - smoothstep(0.78, 1.0, d)) * vFade;
  if (cover <= 0.0) discard;
  // Light enters upper left and pools at the lower right of each bead.
  float pool = smoothstep(-0.7, 0.9, dot(q, vec2(0.6, 0.8)));
  float glint = 1.0 - smoothstep(0.1, 0.26, length(q - vec2(-0.34, -0.38)));
  vec3 col = mix(vec3(0.9, 0.34, 0.06), vec3(1.0, 0.76, 0.4), pool) + glint * 0.7;
  float alpha = cover * 0.92;
  gl_FragColor = vec4(min(col, 1.0) * alpha, alpha);
}
`;
