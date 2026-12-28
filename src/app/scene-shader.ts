// Işın yürütmeyle çizilen sahne: koli, telefon, alışveriş çantası, kalp, para ve toplar.
export const SHADER = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uFocus;
uniform vec2 uMouse;

const vec3 PINK = vec3(0.996, 0.173, 0.333);
const vec3 CYAN = vec3(0.145, 0.957, 0.933);
const vec3 INK = vec3(0.086, 0.094, 0.137);
const vec3 SNOW = vec3(0.97, 0.97, 0.98);

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float dot2(vec2 v) { return dot(v, v); }

float box(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}
float torus(vec3 p, vec2 t) { return length(vec2(length(p.xy) - t.x, p.z)) - t.y; }
float coin(vec3 p, float r, float h) {
  vec2 d = vec2(length(p.xy) - r, abs(p.z) - h);
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - 0.035;
}
float heart2(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.0) return sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355;
  return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}

float bf() { return smoothstep(0.0, 1.0, max(-uFocus, 0.0)); }
float cf() { return smoothstep(0.0, 1.0, max(uFocus, 0.0)); }

vec3 posBox() {
  vec3 p = mix(vec3(-0.85, -0.35, 0.2), vec3(-0.15, -0.2, 1.7), bf());
  p = mix(p, vec3(-1.6, -0.8, -0.9), cf());
  return p + vec3(0.0, 0.09 * sin(uTime * 1.1), 0.0);
}
vec3 posPhone() {
  vec3 p = mix(vec3(0.8, 0.25, 0.1), vec3(1.55, 0.5, -1.0), bf());
  p = mix(p, vec3(0.0, 0.05, 1.1), cf());
  return p + vec3(0.0, 0.1 * sin(uTime * 0.9 + 2.0), 0.0);
}
vec3 spinBox(vec3 p) {
  p -= posBox();
  p.yz = rot(0.42) * p.yz;
  p.xz = rot(0.65 + 0.25 * sin(uTime * 0.5)) * p.xz;
  return p;
}
vec3 spinPhone(vec3 p) {
  p -= posPhone();
  p.xz = rot(-0.38 + 0.22 * sin(uTime * 0.6 + 1.0) + 0.25 * bf()) * p.xz;
  p.xy = rot(0.16 - 0.1 * cf()) * p.xy;
  return p;
}
vec3 spinBag(vec3 p) {
  p -= vec3(1.45, -1.05, 0.2) + vec3(0.25 * cf() + 0.2 * bf(), 0.08 * sin(uTime * 1.3 + 4.0), -0.3 * cf());
  p.xz = rot(-0.5 + 0.2 * sin(uTime * 0.45)) * p.xz;
  p.xy = rot(-0.12) * p.xy;
  return p;
}
vec3 spinHeart(vec3 p) {
  p -= vec3(-1.35, 1.25, -0.1) + vec3(-0.2 * bf(), 0.13 * sin(uTime * 1.4 + 1.0), 0.6 * cf());
  p.xz = rot(0.5 * sin(uTime * 0.8)) * p.xz;
  p.xy = rot(0.22) * p.xy;
  return p;
}
vec3 spinCoin(vec3 p) {
  p -= vec3(1.6, 1.45, -0.6) + vec3(0.0, 0.12 * sin(uTime * 1.2 + 3.0), 0.0);
  p.xz = rot(uTime * 0.9) * p.xz;
  p.xy = rot(0.3) * p.xy;
  return p;
}

vec2 pick(vec2 a, float d, float id) { return d < a.x ? vec2(d, id) : a; }

vec2 map(vec3 p) {
  vec2 r = vec2(20.0, 0.0);
  vec3 q = spinBox(p);
  r = pick(r, box(q, vec3(0.72, 0.6, 0.66), 0.09), 1.0);
  q = spinPhone(p);
  r = pick(r, box(q, vec3(0.62, 1.22, 0.1), 0.09), 2.0);
  q = spinBag(p);
  vec3 b = q;
  b.x /= 1.0 - 0.14 * clamp(q.y, -0.5, 0.5);
  r = pick(r, box(b, vec3(0.44, 0.48, 0.24), 0.06) * 0.9, 3.0);
  r = pick(r, torus(q - vec3(0.0, 0.48, 0.0), vec2(0.22, 0.04)), 4.0);
  q = spinHeart(p);
  vec2 h = q.xy / 0.78 + vec2(0.0, 0.55);
  vec2 w = vec2(heart2(h) * 0.78 + 0.04, abs(q.z) - 0.09);
  r = pick(r, min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.11, 5.0);
  q = spinCoin(p);
  r = pick(r, coin(q, 0.34, 0.05), 6.0);
  r = pick(r, length(p - vec3(-1.85 + 0.1 * sin(uTime), -0.1 + 0.2 * cos(uTime * 0.7), 0.6)) - 0.17, 7.0);
  r = pick(r, length(p - vec3(0.35, 1.75 + 0.14 * sin(uTime * 1.6), -0.5)) - 0.13, 8.0);
  r = pick(r, length(p - vec3(0.45 + 0.12 * cos(uTime * 0.8), -1.45, 1.2)) - 0.12, 5.0);
  return r;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(1.0, -1.0) * 0.0025;
  return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}

float softShadow(vec3 ro, vec3 rd) {
  float res = 1.0, t = 0.05;
  for (int i = 0; i < 22; i++) {
    float d = map(ro + rd * t).x;
    res = min(res, 5.0 * d / t);
    t += clamp(d, 0.08, 0.5);
    if (res < 0.02 || t > 5.0) break;
  }
  return clamp(res, 0.0, 1.0);
}

vec3 albedo(float id, vec3 p, vec3 n) {
  if (id < 1.5) {
    vec3 q = spinBox(p);
    vec3 c = SNOW;
    if (abs(q.x) < 0.17 && (q.y > 0.5 || abs(q.z) > 0.56)) c = PINK;
    if (q.z > 0.6 && q.x > 0.28 && q.x < 0.6 && q.y < -0.18 && q.y > -0.42) c = INK;
    if (q.x > 0.66 && abs(q.y) < 0.09) c = CYAN;
    return c;
  }
  if (id < 2.5) {
    vec3 q = spinPhone(p);
    if (q.z < 0.07 || abs(q.x) > 0.55 || abs(q.y) > 1.14) return INK;
    vec3 c = mix(CYAN, PINK, smoothstep(-0.7, 0.9, q.y + q.x * 0.8));
    vec2 t = q.xy - vec2(0.03, 0.12);
    if (t.x > -0.17 && abs(t.y) < (0.24 - t.x) * 0.62) c = SNOW;
    if (abs(q.y - 1.03) < 0.035 && abs(q.x) < 0.14) c = INK;
    if (q.y < -0.72 && q.y > -0.98 && abs(q.x) < 0.45) c = SNOW;
    if (abs(q.y + 0.85) < 0.05 && q.x > -0.36 && q.x < 0.05) c = INK;
    if (length(q.xy - vec2(0.3, -0.85)) < 0.075) c = PINK;
    return c;
  }
  if (id < 3.5) {
    vec3 q = spinBag(p);
    return (q.z > 0.2 && length(q.xy - vec2(0.0, -0.05)) < 0.17) ? SNOW : CYAN;
  }
  if (id < 4.5) return INK;
  if (id < 5.5) return PINK;
  if (id < 6.5) {
    vec3 q = spinCoin(p);
    return length(q.xy) < 0.2 ? SNOW : CYAN;
  }
  if (id < 7.5) return CYAN;
  return INK;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y);
  vec3 ro = vec3(0.0, 0.0, 7.2);
  vec3 rd = normalize(vec3(uv, -2.7));
  ro.xz = rot(uMouse.x * 0.22) * ro.xz;
  rd.xz = rot(uMouse.x * 0.22) * rd.xz;
  ro.yz = rot(uMouse.y * 0.12) * ro.yz;
  rd.yz = rot(uMouse.y * 0.12) * rd.yz;

  // Sahneyi saran küre dışındaki pikseller yürütülmez.
  float b = dot(ro, rd);
  float disc = b * b - dot(ro, ro) + 9.6;
  float t = 20.0;
  vec2 hit = vec2(0.0);
  // Kenar yumuşatma: ışının yüzeyi bir pikselden yakın geçtiği nokta yarı saydam çizilir.
  float pixel = 2.0 / (min(uRes.x, uRes.y) * 2.7);
  float near = pixel;
  float cover = 0.0;
  if (disc > 0.0) {
    t = max(-b - sqrt(disc), 0.0);
    float end = -b + sqrt(disc);
    for (int i = 0; i < 80; i++) {
      vec2 d = map(ro + rd * t);
      if (d.x < 0.0015) { hit = vec2(1.0, d.y); cover = 1.0; break; }
      if (d.x / t < near) { near = d.x / t; hit = vec2(0.5, d.y); cover = 1.0 - near / pixel; }
      t += d.x;
      if (t > end) break;
    }
    if (hit.x == 0.5) {
      // En yakın geçiş noktasını yeniden bul.
      float u = max(-b - sqrt(disc), 0.0), best = 1.0;
      for (int i = 0; i < 80; i++) {
        float d = map(ro + rd * u).x;
        if (d / u < best) { best = d / u; t = u; }
        u += max(d, 0.001);
        if (u > end) break;
      }
    }
  }

  vec3 light = normalize(vec3(-0.45, 0.8, 0.55));
  if (hit.x > 0.0) {
    vec3 p = ro + rd * t;
    vec3 n = normalAt(p);
    vec3 base = albedo(hit.y, p, n);
    float diff = clamp(dot(n, light) * 0.6 + 0.4, 0.0, 1.0);
    float sh = softShadow(p + n * 0.02, light);
    float ao = 1.0;
    for (int i = 1; i <= 4; i++) {
      float h = 0.07 * float(i);
      ao -= (h - map(p + n * h).x) * (0.55 / float(i));
    }
    ao = clamp(ao, 0.0, 1.0);
    vec3 refl = reflect(rd, n);
    float spec = pow(clamp(dot(refl, light), 0.0, 1.0), 48.0) * sh;
    // Stüdyo yansıması: üstte geniş bir ışık kutusu.
    float studio = smoothstep(0.55, 0.9, refl.y) * 0.22 + smoothstep(0.85, 0.99, abs(refl.x)) * 0.12;
    float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 3.0);
    vec3 col = base * (0.56 + 0.56 * diff * (0.6 + 0.4 * sh)) * (0.68 + 0.32 * ao);
    col += spec * 0.55 + studio + fres * mix(vec3(0.35), CYAN, 0.35 * step(0.0, -n.x)) * 0.5;
    gl_FragColor = vec4(min(col, 1.0), 1.0) * cover;
    return;
  }

  // Boşluk saydam kalır; zemine yumuşak gölge düşer.
  float alpha = 0.0;
  if (rd.y < -0.02) {
    float tf = (-2.25 - ro.y) / rd.y;
    vec3 p = ro + rd * tf;
    if (length(p.xz) < 4.0) {
      float sh = softShadow(p, normalize(vec3(-0.12, 1.0, 0.1)));
      alpha = (1.0 - sh) * 0.2 * smoothstep(3.6, 1.2, length(p.xz));
    }
  }
  gl_FragColor = vec4(INK * alpha, alpha);
}
`;
