import { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const NAVY = '#0B2545';

// ---- Lighting: the key light slowly circles the scene, like day and night ----
// The planets and the globe-dot shader share its direction, so both are always lit from the same side.
const KEY_LIGHT_DISTANCE = 300;
const DAYLIGHT_START = 2.3; // starting angle: upper left, in front of the globe
const DAYLIGHT_SPEED = 0.11; // radians per second (one day lasts just under a minute)
/** Key-light direction at an angle: it circles the globe but leans toward the viewer, so night faces front only briefly. */
const daylightDir = (angle: number, out: THREE.Vector3) =>
  out.set(Math.cos(angle), 0.42 + 0.12 * Math.sin(angle * 0.5), Math.sin(angle) * 0.75 + 0.4).normalize();
const KEY_LIGHT_START = daylightDir(DAYLIGHT_START, new THREE.Vector3()).multiplyScalar(KEY_LIGHT_DISTANCE).toArray();

// ---- Globe: small blue dots spread evenly over a sphere ----
const GLOBE_RADIUS = 84;
// Phones and tablets (coarse pointer) get fewer, slightly larger dots
const COARSE_POINTER = typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;
const DOT_COUNT = COARSE_POINTER ? 1000 : 1500;
const DOT_SIZE = COARSE_POINTER ? 2.4 : 2.1;
const DOT_LIT = '#5CC8FF'; // side facing the light
const DOT_SHADOW = '#0B3FA8'; // side away from it
const DOT_SPARK = '#CFF3FF'; // the few twinkling dots
const DOT_GLOW = '#1A9BFF'; // dots lit up by the cursor or the signal ripple (and the logo pulse)
const GLOW_COLOR = new THREE.Color(DOT_GLOW);
// The globe is laid out for this canvas aspect (width / height); narrower canvases (phones) shrink the scene to fit
const DESIGN_ASPECT = 0.87;

// ---- Cursor field: dots near the pointer brighten and lift off the globe, then settle back ----
const CURSOR_RADIUS = 32; // world units
const CURSOR_LIFT = 14;

// ---- Signal ripple: every few seconds a ring of brighter dots travels out from the logo over the globe ----
const RIPPLE_FIRST = 3.4; // seconds after mount, once the intro has settled
const RIPPLE_PERIOD = 5.5;
const RIPPLE_DURATION = 2.8;
const RIPPLE_REACH = 1.75; // radians from the point facing the viewer (just past the globe's visible edge)
const RIPPLE_WIDTH = 0.13; // radians

// ---- Scroll: as the hero scrolls away the globe tilts back and dims, and the planets drift out and fade ----
const SCROLL_RANGE = 0.85; // share of the viewport height over which the hand-off plays
const SCROLL_DRIFT = 0.12; // how much the orbits widen
const STACKED_BELOW = 1024; // below this width (Tailwind lg) the hero stacks the globe under the copy

// ---- Logo at the centre ----
const LOGO_RADIUS = 48;
// Where the round badge sits in the original 1278x1230 logo (measured): centre + radius in px.
// Scaled at runtime to the texture's real size (we load the 512px /logo-512.webp) and used to crop
// the texture to a square around the badge so it maps onto the circle undistorted.
const LOGO_BADGE = { cx: 636, cy: 602, r: 553 };
const LOGO_SOURCE_WIDTH = 1278;
const SWEEP_ARC = 1.1; // radians of the light gleam that travels around the logo's rim
const SWEEP_SPEED = 0.7; // radians per second
// Logo pulse: each time the signal ripple leaves the logo, its rim lights up and a soft halo breathes out
const PULSE_HALO = 11; // halo width beyond the logo's white rim, world units
const PULSE_STRENGTH = 0.6;
const NAVY_COLOR = new THREE.Color(NAVY);

// ---- Planets: small detailed worlds on tilted, slightly elliptical, invisible orbits ----
type PlanetKind = 'ocean' | 'giant' | 'ice' | 'iceGiant' | 'steel' | 'cobalt';
interface RingSpec {
  inner: number; // radii in planet sizes
  outer: number;
  tilt: number;
  colors: [string, string]; // inner edge, outer edge
}
interface MoonSpec {
  distance: number; // in planet sizes
  size: number; // in planet sizes
  speed: number; // radians per second
  tilt: number;
  offset: number;
}
interface PlanetSpec {
  kind: PlanetKind;
  shell: number; // which orbit shell (ORBIT_SHELLS) the planet travels on
  offset: number; // starting angle on that shell
  size: number;
  spin: number; // self-rotation, radians per second
  axialTilt: number;
  atmosphere: string; // rim-glow colour
  clouds?: boolean; // separate cloud layer drifting over the surface
  ring?: RingSpec;
  moons?: MoonSpec[];
  seed: number;
}
// ---- Orbits: three shells around the logo, each carrying two planets on roughly opposite sides ----
// Each shell is a circle tilted toward the viewer (tilt: 0 = edge-on, PI/2 = face-on) and then turned in the screen
// (roll). The tilts are chosen so no planet ever crosses the logo: on the near side a planet swings below it, larger
// and in front of the dots; on the far side it passes above it, smaller, behind the dots and slightly hazed.
// Two planets per shell keep the composition balanced at every moment. Inner shells are a little more face-on.
const ORBIT_SHELLS = [
  { a: 66, tilt: 1.24, roll: -0.32 }, // small rocky worlds, close to the logo
  { a: 77, tilt: 1.16, roll: 0.4 }, // the ringed giant and the cobalt world
  { a: 88, tilt: 0.94, roll: -0.08 } // the ocean world and the ice giant, with the deepest swing
];
const PLANETS: PlanetSpec[] = [
  { kind: 'steel', shell: 0, offset: 0.2, size: 2.5, spin: 0.55, axialTilt: 0.1, atmosphere: '#DCE5F0', seed: 88 },
  { kind: 'ice', shell: 0, offset: 0.2 + Math.PI + 0.35, size: 3.0, spin: 0.3, axialTilt: 0.2, atmosphere: '#C4ECFF', seed: 42 },
  {
    kind: 'giant', shell: 1, offset: 1.9, size: 5.0, spin: 0.7, axialTilt: -0.4, atmosphere: '#8FBDEB',
    ring: { inner: 1.45, outer: 2.1, tilt: 1.22, colors: ['#7FA9D1', '#E4F1FB'] },
    moons: [{ distance: 2.45, size: 0.2, speed: 1.3, tilt: 0.35, offset: 0 }],
    seed: 21
  },
  {
    kind: 'cobalt', shell: 1, offset: 1.9 + Math.PI - 0.3, size: 3.4, spin: 0.6, axialTilt: -0.25, atmosphere: '#7DB4FF', clouds: true,
    moons: [{ distance: 2.1, size: 0.24, speed: -1.7, tilt: -0.5, offset: 2 }],
    seed: 105
  },
  { kind: 'ocean', shell: 2, offset: 3.6, size: 4.5, spin: 0.45, axialTilt: 0.35, atmosphere: '#6FD6FF', clouds: true, seed: 7 },
  {
    kind: 'iceGiant', shell: 2, offset: 3.6 + Math.PI + 0.25, size: 3.5, spin: 0.5, axialTilt: 1.35, atmosphere: '#9CD4FF',
    ring: { inner: 1.6, outer: 1.85, tilt: 0, colors: ['#9EC6EA', '#EAF4FC'] },
    seed: 63
  }
];
const orbitSize = (pl: PlanetSpec) => ORBIT_SHELLS[pl.shell].a;
const OUTER_LAP = 60; // seconds per lap on the outer shell; inner shells are faster (Kepler's third law)
const OUTER_A = Math.max(...ORBIT_SHELLS.map((sh) => sh.a));
/** Angular speed (radians per second) on a shell of this size: every planet travels the same way round. */
const meanMotion = (a: number) => ((2 * Math.PI) / OUTER_LAP) * (OUTER_A / a) ** 1.5;
// Depth haze: on the far side of their orbits the planets blend a little toward the page background
const HAZE_COLOR = new THREE.Color('#DCE8F4');
const HAZE_AMOUNT = 0.24;

// ---- Intro timeline (seconds) ----
const LOGO_IN = 0.8; // logo pops in
const DOTS_START = 0.15;
const DOTS_DURATION = 1.7; // dots spiral in from scattered positions
const PLANETS_START = 1.2;
const PLANET_STAGGER = 0.16; // planets glide out onto their orbits one after another
const PLANETS_DURATION = 1.1;

// ---- Hover: a planet under the pointer grows a little, glows and slows down ----
const HOVER_SCALE = 0.25;
const HOVER_SLOWDOWN = 0.75;

// ---- Drag to spin ----
const DRAG_SPEED = 0.008; // radians per dragged pixel
const SPIN_DAMPING = 2.2; // how fast a flick slows down (per second)
const TILT_RETURN = 1.6; // how fast a dragged tilt eases back (per second)

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);

/**
 * Shader for the globe dots: lit from the key light (lighter cyan facing it, deeper blue in shadow),
 * bigger and brighter on the near side, faint on the far side, a few twinkling, and an intro in which
 * every dot spirals in from a scattered start position to its place on the sphere.
 * Dots near the cursor lift off the surface and light up, and so do the dots under the passing signal ripple.
 */
function createGlobeDotMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uSize: { value: DOT_SIZE },
      uScale: { value: 360 },
      uFade: { value: 1 },
      uLightDir: { value: daylightDir(DAYLIGHT_START, new THREE.Vector3()) },
      uLit: { value: new THREE.Color(DOT_LIT) },
      uShadow: { value: new THREE.Color(DOT_SHADOW) },
      uSpark: { value: new THREE.Color(DOT_SPARK) },
      uGlow: { value: new THREE.Color(DOT_GLOW) },
      uCursor: { value: new THREE.Vector3() },
      uCursorStrength: { value: 0 },
      uRipple: { value: new THREE.Vector2() }
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute vec3 aScatter;
      uniform float uTime;
      uniform float uIntro;
      uniform float uSize;
      uniform float uScale;
      uniform float uFade;
      uniform vec3 uLightDir;
      uniform vec3 uLit;
      uniform vec3 uShadow;
      uniform vec3 uSpark;
      uniform vec3 uGlow;
      uniform vec3 uCursor;
      uniform float uCursorStrength;
      uniform vec2 uRipple; // x: how far the ring has travelled from the point facing the viewer (radians), y: its strength
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        // Intro: each dot starts at its own moment and swirls in around the vertical axis
        float t = clamp((uIntro - aSeed * 0.45) / 0.55, 0.0, 1.0);
        float e = 1.0 - pow(1.0 - t, 3.0);
        float ang = (1.0 - e) * 2.4;
        vec3 s = aScatter;
        s.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * s.xz;
        vec3 p = mix(s, position, e);

        vec3 n = normalize(mat3(modelMatrix) * position);
        vec4 world = modelMatrix * vec4(p, 1.0);

        // Cursor field: dots close to the pointer lift off the surface
        float dc = distance(world.xyz, uCursor) / ${CURSOR_RADIUS.toFixed(1)};
        float pull = uCursorStrength * exp(-dc * dc) * e;
        world.xyz += n * pull * ${CURSOR_LIFT.toFixed(1)};

        // Signal ripple: a ring centred on the point of the globe that faces the viewer
        float fromFront = acos(clamp(dot(n, normalize(cameraPosition)), -1.0, 1.0));
        float dr = (fromFront - uRipple.x) / ${RIPPLE_WIDTH.toFixed(2)};
        float ring = uRipple.y * exp(-dr * dr) * e;
        float glow = max(pull, ring);

        vec4 mv = viewMatrix * world;
        gl_Position = projectionMatrix * mv;

        float facing = dot(n, normalize(cameraPosition - world.xyz)); // 1 near side, -1 far side
        float light = dot(n, uLightDir) * 0.5 + 0.5;
        vec3 col = mix(uShadow, uLit, smoothstep(0.2, 0.95, light));

        float twinkle = step(0.93, aSeed) * (0.5 + 0.5 * sin(uTime * 2.2 + aSeed * 60.0));
        col = mix(col, uSpark, twinkle * 0.8);
        vColor = mix(col, uGlow, glow * 0.9);

        float depthScale = mix(0.55, 1.25, facing * 0.5 + 0.5);
        gl_PointSize = uSize * depthScale * (1.0 + twinkle * 0.6 + max(pull * 1.6, ring * 1.3)) * uScale / -mv.z;
        float alpha = mix(0.12, 1.0, smoothstep(-0.7, 0.5, facing)) * smoothstep(0.0, 0.35, t);
        vAlpha = min(alpha + glow * 0.45, 1.0) * uFade;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = 1.0 - smoothstep(0.32, 0.5, d);
        if (a * vAlpha < 0.02) discard;
        gl_FragColor = vec4(vColor, a * vAlpha);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false
  });
}

// ---- Procedural planet surfaces (painted once into small equirectangular canvases) ----
type RGB = [number, number, number];
const rgb = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const smoothstep = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
function ramp(stops: [number, RGB][], t: number): RGB {
  t = clamp01(t);
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  }
  return stops[stops.length - 1][1];
}

/** Deterministic PRNG so every visit paints the same planets. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fractal value noise for an equirectangular map; seamless around the planet (u wraps). */
function makeFbm(seed: number, octaves = 4) {
  const rnd = mulberry32(seed);
  const layers = Array.from({ length: octaves }, (_, o) => {
    const gw = 6 << o;
    const gh = 3 << o;
    return { gw, gh, grid: Float32Array.from({ length: gw * (gh + 1) }, () => rnd()) };
  });
  const s = (t: number) => t * t * (3 - 2 * t);
  return (u: number, v: number) => {
    let sum = 0, amp = 0.5, norm = 0;
    for (const { gw, gh, grid } of layers) {
      const x = u * gw, y = v * gh;
      const x0 = Math.floor(x), y0 = Math.min(Math.floor(y), gh - 1);
      const fx = s(x - x0), fy = s(y - y0);
      const xa = ((x0 % gw) + gw) % gw, xb = (xa + 1) % gw;
      const top = grid[y0 * gw + xa] + (grid[y0 * gw + xb] - grid[y0 * gw + xa]) * fx;
      const bot = grid[(y0 + 1) * gw + xa] + (grid[(y0 + 1) * gw + xb] - grid[(y0 + 1) * gw + xa]) * fx;
      sum += (top + (bot - top) * fy) * amp;
      norm += amp;
      amp *= 0.5;
    }
    return sum / norm;
  };
}

function paintTexture(w: number, h: number, shade: (u: number, v: number) => RGB, alpha?: (u: number, v: number) => number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = x / w, v = h > 1 ? y / (h - 1) : 0.5;
      const [r, g, b] = shade(u, v);
      const i = (y * w + x) * 4;
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = alpha ? alpha(u, v) * 255 : 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Ocean world: deep and shallow blues, pale islands, white cloud bands and small ice caps. */
function oceanTexture(seed: number) {
  const land = makeFbm(seed, 5);
  const clouds = makeFbm(seed + 99, 4);
  const deep = rgb('#0757A8'), shallow = rgb('#22A4E8'), coast = rgb('#7FD8F2'), high = rgb('#CDF1FB'), white = rgb('#FFFFFF');
  return paintTexture(256, 128, (u, v) => {
    const e = land(u, v);
    let c = e < 0.54 ? mix(deep, shallow, smoothstep(0.25, 0.54, e)) : mix(coast, high, smoothstep(0.54, 0.75, e));
    const lat = Math.abs(v - 0.5) * 2;
    c = mix(c, white, smoothstep(0.82, 0.95, lat)); // polar caps
    const cl = smoothstep(0.56, 0.72, clouds(u * 1.0, v * 0.9 + 0.05 * Math.sin(u * Math.PI * 6)));
    return mix(c, white, cl * 0.8);
  });
}

/** Gas giant: warped navy-to-ice bands with one pale storm. */
function giantTexture(seed: number) {
  const n = makeFbm(seed, 3);
  const stops: [number, RGB][] = [
    [0, rgb('#0B2545')],
    [0.35, rgb('#173F70')],
    [0.6, rgb('#2F6DAA')],
    [0.82, rgb('#8EBAE2')],
    [1, rgb('#DCEBF8')]
  ];
  const storm = rgb('#EAF5FF');
  return paintTexture(256, 128, (u, v) => {
    const t = v + (n(u, v) - 0.5) * 0.09;
    const b = 0.5 + 0.3 * Math.sin(t * Math.PI * 13 + 1.3) + 0.14 * Math.sin(t * Math.PI * 29) + 0.06 * Math.sin(t * Math.PI * 61 + 2);
    let c = ramp(stops, b);
    let du = Math.abs(u - 0.3);
    du = Math.min(du, 1 - du);
    const d = Math.sqrt((du / 0.075) ** 2 + ((v - 0.62) / 0.04) ** 2);
    if (d < 1.25) c = mix(c, d < 1 ? storm : rgb('#1D4A80'), d < 1 ? (1 - d * d) * 0.85 : (1.25 - d) * 2);
    return c;
  });
}

/** Small ice world: mottled pale blues with craters (also used, tinted, for the moon). */
function iceTexture(seed: number) {
  const n = makeFbm(seed, 5);
  const rnd = mulberry32(seed + 5);
  const craters = Array.from({ length: 16 }, () => ({ u: rnd(), v: 0.15 + rnd() * 0.7, r: 0.025 + rnd() * 0.06 }));
  const stops: [number, RGB][] = [
    [0, rgb('#5E9CC8')],
    [0.45, rgb('#9FD2F0')],
    [0.7, rgb('#D2EEFB')],
    [1, rgb('#F4FBFF')]
  ];
  return paintTexture(256, 128, (u, v) => {
    let c = ramp(stops, n(u, v) * 1.15 - 0.05);
    const stretch = Math.max(Math.sin(Math.PI * v), 0.2); // equirectangular maps widen toward the poles
    for (const cr of craters) {
      let du = Math.abs(u - cr.u);
      du = Math.min(du, 1 - du) * stretch * 2;
      const d = Math.sqrt(du * du + (v - cr.v) ** 2) / cr.r;
      if (d < 1) c = mix(c, rgb('#4F86B0'), (1 - d * d) * 0.35);
      else if (d < 1.2) c = mix(c, rgb('#FFFFFF'), (1.2 - d) * 2.5 * 0.5);
    }
    return c;
  });
}

/** Ice giant: soft sky-blue bands with a hazy pole. */
function iceGiantTexture(seed: number) {
  const n = makeFbm(seed, 3);
  const stops: [number, RGB][] = [
    [0, rgb('#3E9FD6')],
    [0.5, rgb('#8CCBF0')],
    [1, rgb('#E1F3FD')]
  ];
  const haze = rgb('#F3FAFF');
  return paintTexture(256, 128, (u, v) => {
    const t = v + (n(u, v) - 0.5) * 0.05;
    const c = ramp(stops, 0.55 + 0.18 * Math.sin(t * Math.PI * 7) + 0.08 * Math.sin(t * Math.PI * 19 + 1));
    return mix(c, haze, smoothstep(0.75, 0.98, Math.abs(v - 0.5) * 2) * 0.7);
  });
}

/** Steel world: brushed silver-grey plains streaked by wind, with bright frost at the poles (the scene's silver accent). */
function steelTexture(seed: number) {
  const n = makeFbm(seed, 5);
  const streaks = makeFbm(seed + 3, 3);
  const stops: [number, RGB][] = [
    [0, rgb('#4A5A70')],
    [0.35, rgb('#7D8CA2')],
    [0.65, rgb('#B5C1D1')],
    [1, rgb('#EAEFF5')]
  ];
  const frost = rgb('#F8FAFC');
  return paintTexture(256, 128, (u, v) => {
    const streak = 0.5 + 0.5 * Math.sin((u * 10 + streaks(u, v) * 2.5 + v * 3) * Math.PI * 2);
    const c = ramp(stops, n(u, v) * 0.9 + streak * 0.14 - 0.04);
    return mix(c, frost, smoothstep(0.86, 0.97, Math.abs(v - 0.5) * 2));
  });
}

/** Cobalt cloud world: turbulent royal-blue bands. */
function cobaltTexture(seed: number) {
  const n = makeFbm(seed, 4);
  const stops: [number, RGB][] = [
    [0, rgb('#0B2A5B')],
    [0.4, rgb('#1D4ED8')],
    [0.7, rgb('#4F8DF5')],
    [1, rgb('#C7DCFF')]
  ];
  return paintTexture(256, 128, (u, v) => {
    const t = v + (n(u, v) - 0.5) * 0.22;
    return ramp(stops, 0.5 + 0.32 * Math.sin(t * Math.PI * 10 + 0.7) + 0.12 * Math.sin(t * Math.PI * 27 + u * Math.PI * 4));
  });
}

/** Cloud layer: white wisps on a transparent map, stretched along the latitudes. */
function cloudTexture(seed: number) {
  const n = makeFbm(seed, 5);
  return paintTexture(
    256,
    128,
    () => [255, 255, 255],
    (u, v) => smoothstep(0.52, 0.74, n(u, v * 0.8 + 0.06 * Math.sin(u * Math.PI * 8))) * 0.85
  );
}

const SURFACES: Record<PlanetKind, (seed: number) => THREE.CanvasTexture> = {
  ocean: oceanTexture,
  giant: giantTexture,
  ice: iceTexture,
  iceGiant: iceGiantTexture,
  steel: steelTexture,
  cobalt: cobaltTexture
};

/** Ring bands: a 1D strip, mapped radially across the ring. */
function ringTexture(seed: number, colors: [string, string]) {
  const rnd = mulberry32(seed);
  const bands = Array.from({ length: 2 }, () => rnd() * Math.PI * 2);
  const inner = rgb(colors[0]), outer = rgb(colors[1]);
  const density = (u: number) =>
    0.35 + 0.35 * (0.5 + 0.5 * Math.sin(u * 47 + bands[0])) + 0.2 * (0.5 + 0.5 * Math.sin(u * 113 + bands[1]));
  return paintTexture(
    512,
    1,
    (u) => mix(inner, outer, u),
    (u) => {
      const gap = 1 - 0.85 * (1 - smoothstep(0, 0.035, Math.abs(u - 0.64))); // one clear division
      const edge = smoothstep(0, 0.06, u) * (1 - smoothstep(0.9, 1, u));
      return clamp01(density(u) * gap * edge * 0.9);
    }
  );
}

/** RingGeometry with UVs running from the inner edge (u=0) to the outer edge (u=1). */
function createRingGeometry(inner: number, outer: number) {
  const geo = new THREE.RingGeometry(inner, outer, 128, 1);
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
  }
  return geo;
}

/** Partial ring whose UVs run along the arc (u=0 at the start, u=1 at the end), for the logo's rim gleam. */
function createArcGeometry(inner: number, outer: number, arc: number) {
  const geo = new THREE.RingGeometry(inner, outer, 64, 1, 0, arc);
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let ang = Math.atan2(v.y, v.x);
    if (ang < 0) ang += Math.PI * 2;
    if (ang > Math.PI * 2 - 1e-4) ang = 0;
    uv.setXY(i, ang / arc, 0.5);
  }
  return geo;
}

/** Fresnel rim glow: clear in the middle, coloured toward the silhouette; uStrength brightens it on hover. */
function createAtmosphereMaterial(color: string) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: 0.85 } },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.6);
        gl_FragColor = vec4(uColor, min(rim * uStrength, 1.0));
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false
  });
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;


/**
 * Minimal hero visual: the round SHM logo inside a slowly turning, lit globe of small blue dots,
 * with six small, detailed planets in the brand's blues on three nested orbit shells that frame the logo without
 * ever crossing it (two planets per shell, inner shells faster).
 * The logo is a disc at the globe's centre, so near-side dots and planets cross over it and far-side
 * ones pass behind it. The light slowly circles the scene (day and night), a faint signal ripple travels
 * out from the logo every few seconds (the logo's rim pulses as it leaves), and dots near the pointer lift and light up. Visitors can drag the
 * globe to spin it (a flick keeps it turning), and a planet under the pointer grows a little, glows and
 * slows down. As the hero scrolls away, the globe tilts back and dims and the planets drift out and fade.
 */
export function ParticleGlobe() {
  const gl = useThree((s) => s.gl);
  const rootRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const sweepRef = useRef<THREE.Mesh>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const rimRef = useRef<THREE.Mesh>(null);
  const systemRef = useRef<THREE.Group>(null);
  const planetPhase = useRef(0); // eased drag + pointer offset along the orbits
  const planetRefs = useRef<(THREE.Group | null)[]>([]);
  const bodyRefs = useRef<(THREE.Mesh | null)[]>([]);
  const cloudRefs = useRef<(THREE.Mesh | null)[]>([]);
  const moonRefs = useRef<(THREE.Group | null)[][]>(PLANETS.map(() => []));
  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);
  const reduceMotion = useMemo(prefersReducedMotion, []);
  const dotMaterial = useMemo(() => createGlobeDotMaterial(), []);

  // Dotted globe: a Fibonacci spiral spreads the dots evenly (no rows or seams).
  // Each dot also gets a random seed (intro timing, twinkle) and a scattered start position for the intro.
  const globeGeometry = useMemo(() => {
    const rnd = mulberry32(1234);
    const pos = new Float32Array(DOT_COUNT * 3);
    const scatter = new Float32Array(DOT_COUNT * 3);
    const seed = new Float32Array(DOT_COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));
    const dir = new THREE.Vector3();
    for (let i = 0; i < DOT_COUNT; i++) {
      const y = 1 - ((i + 0.5) / DOT_COUNT) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * golden;
      pos.set([Math.cos(th) * r * GLOBE_RADIUS, y * GLOBE_RADIUS, Math.sin(th) * r * GLOBE_RADIUS], i * 3);
      dir.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(GLOBE_RADIUS * (1.4 + rnd()));
      scatter.set([dir.x, dir.y, dir.z], i * 3);
      seed[i] = rnd();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return geo;
  }, []);

  // Planet surfaces, clouds, rings and atmospheres (built once)
  const planetAssets = useMemo(
    () =>
      PLANETS.map((pl) => ({
        surface: SURFACES[pl.kind](pl.seed),
        clouds: pl.clouds ? cloudTexture(pl.seed + 500) : null,
        atmosphere: createAtmosphereMaterial(pl.atmosphere),
        orbitQuat: new THREE.Quaternion().setFromEuler(new THREE.Euler(ORBIT_SHELLS[pl.shell].tilt, 0, ORBIT_SHELLS[pl.shell].roll, 'ZYX')), // tilt, then roll in the screen
        ring: pl.ring
          ? { geometry: createRingGeometry(pl.size * pl.ring.inner, pl.size * pl.ring.outer), texture: ringTexture(pl.seed, pl.ring.colors) }
          : null
      })),
    []
  );
  const moonTexture = useMemo(() => iceTexture(77), []);
  const sweep = useMemo(
    () => ({
      geometry: createArcGeometry(LOGO_RADIUS - 0.4, LOGO_RADIUS + 0.6, SWEEP_ARC),
      texture: paintTexture(128, 1, () => [255, 255, 255], (u) => Math.pow(Math.sin(Math.PI * u), 3))
    }),
    []
  );
  const halo = useMemo(
    () => ({
      geometry: createRingGeometry(LOGO_RADIUS + 3.2, LOGO_RADIUS + 3.2 + PULSE_HALO),
      texture: paintTexture(64, 1, () => [255, 255, 255], (u) => Math.pow(1 - u, 2.2))
    }),
    []
  );
  const anomalies = useRef(PLANETS.map((pl) => pl.offset)); // current angle of each planet on its orbit
  const hovered = useRef(-1);
  const hoverAmount = useRef(PLANETS.map(() => 0));

  /** Position on a planet's orbit (world space), with the orbit size scaled for the intro glide. */
  const orbitPoint = (i: number, theta: number, scale: number, out: THREE.Vector3) => {
    const r = orbitSize(PLANETS[i]) * scale;
    return out.set(Math.cos(theta) * r, 0, Math.sin(theta) * r).applyQuaternion(planetAssets[i].orbitQuat);
  };

  /**
   * Advance the planets (inner shells faster), turn them, their clouds
   * and moons, and haze them slightly on the far side. `phase` turns the whole system along the orbits (drag + lean).
   */
  const updatePlanets = (time: number, dt: number, introAt: (i: number) => number, away = 0, phase = 0) => {
    const fade = 1 - smoothstep(0, 0.75, away); // planets shrink away as the hero scrolls out
    PLANETS.forEach((pl, i) => {
      const intro = introAt(i);
      const ease = 1 - Math.exp(-dt * 8);
      const h = (hoverAmount.current[i] += ((hovered.current === i ? 1 : 0) - hoverAmount.current[i]) * ease);
      const theta = anomalies.current[i];
      const g = planetRefs.current[i];
      let haze = 0;
      if (g) {
        orbitPoint(i, theta + phase, (0.55 + 0.45 * intro) * (1 + SCROLL_DRIFT * away), g.position);
        g.scale.setScalar(Math.max(intro * fade, 0.001) * (1 + HOVER_SCALE * h));
        haze = HAZE_AMOUNT * (1 - smoothstep(-0.9, 0.35, g.position.z / orbitSize(pl)));
      }
      const body = bodyRefs.current[i];
      if (body) {
        body.rotation.y = time * pl.spin;
        const mat = body.material as THREE.MeshStandardMaterial;
        mat.color.setScalar(1 - haze);
        mat.emissive.copy(HAZE_COLOR).multiplyScalar(haze);
      }
      const clouds = cloudRefs.current[i];
      if (clouds) {
        clouds.rotation.y = time * pl.spin * 1.35 + 0.5; // clouds drift a little faster than the ground
        (clouds.material as THREE.MeshStandardMaterial).color.setScalar(1 - haze * 0.5);
      }
      moonRefs.current[i].forEach((m, k) => {
        if (m && pl.moons) m.rotation.y = pl.moons[k].offset + time * pl.moons[k].speed;
      });
      planetAssets[i].atmosphere.uniforms.uStrength.value = (0.85 + 0.8 * h) * (1 - haze);

      anomalies.current[i] = theta + dt * meanMotion(orbitSize(pl)) * (1 - HOVER_SLOWDOWN * h);
    });
  };

  // Drag to spin: horizontal drags turn the globe, vertical drags tilt it; a flick keeps spinning
  const drag = useRef({ active: false, x: 0, y: 0, t: 0, offY: 0, offX: 0, vel: 0 });
  const cursor = useRef({ inside: false, strength: 0, point: new THREE.Vector3() });
  const scroll = useRef(0);
  const scratch = useMemo(
    () => ({ light: new THREE.Vector3(), ray: new THREE.Ray(), hit: new THREE.Vector3(), sphere: new THREE.Sphere(new THREE.Vector3(), GLOBE_RADIUS) }),
    []
  );
  useEffect(() => {
    if (reduceMotion) return;
    const el = gl.domElement;
    const d = drag.current;
    el.style.touchAction = 'pan-y'; // vertical swipes still scroll the page
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      d.active = true;
      d.x = e.clientX;
      d.y = e.clientY;
      d.t = e.timeStamp;
      d.vel = 0;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      cursor.current.inside = e.pointerType !== 'touch'; // the cursor field is for mice and pens, not fingers
      if (!d.active) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      const dtSec = Math.max((e.timeStamp - d.t) / 1000, 1 / 240);
      d.x = e.clientX;
      d.y = e.clientY;
      d.t = e.timeStamp;
      d.offY += dx * DRAG_SPEED;
      d.offX = clamp(d.offX + dy * DRAG_SPEED * 0.6, -0.6, 0.6);
      d.vel = clamp(d.vel * 0.7 + ((dx * DRAG_SPEED) / dtSec) * 0.3, -6, 6);
    };
    const onUp = (e: PointerEvent) => {
      if (!d.active) return;
      d.active = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    const onLeave = () => {
      cursor.current.inside = false;
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [gl, reduceMotion]);

  // Load the logo texture without Suspense, cropped to the round badge
  useEffect(() => {
    let loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().load(
      '/logo-512.webp?v=2',
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        const img = texture.image as { width: number; height: number };
        const k = img.width / LOGO_SOURCE_WIDTH;
        const cx = LOGO_BADGE.cx * k, cy = LOGO_BADGE.cy * k, r = LOGO_BADGE.r * k;
        texture.repeat.set((2 * r) / img.width, (2 * r) / img.height);
        texture.offset.set((cx - r) / img.width, 1 - (cy + r) / img.height); // flipY: v runs bottom to top
        texture.anisotropy = 8;
        texture.needsUpdate = true;
        loaded = texture;
        setLogoTexture(texture);
      },
      undefined,
      (err) => console.error('Error loading logo texture:', err)
    );
    return () => {
      loaded?.dispose();
    };
  }, []);

  // Free GPU resources on unmount
  useEffect(() => {
    const root = rootRef.current;
    return () => {
      dotMaterial.dispose();
      globeGeometry.dispose();
      moonTexture.dispose();
      sweep.geometry.dispose();
      sweep.texture.dispose();
      halo.geometry.dispose();
      halo.texture.dispose();
      planetAssets.forEach((p) => {
        p.surface.dispose();
        p.clouds?.dispose();
        p.atmosphere.dispose();
        p.ring?.geometry.dispose();
        p.ring?.texture.dispose();
      });
      root?.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry?.dispose();
          const mats = Array.isArray(object.material) ? object.material : [object.material];
          mats.forEach((mat) => mat?.dispose());
        }
      });
    };
  }, [dotMaterial, globeGeometry, moonTexture, planetAssets, sweep, halo]);

  const placedStatic = useRef(false);
  useFrame((state, delta) => {
    // Point sizes follow the canvas height, as three's own size attenuation does
    dotMaterial.uniforms.uScale.value = (state.size.height * state.viewport.dpr) / 2;
    // Narrow canvases (phones) shrink the whole scene so the outer planets stay inside the frame
    const fit = Math.min(1, state.size.width / state.size.height / DESIGN_ASPECT);
    rootRef.current?.scale.setScalar(fit);

    if (reduceMotion) {
      if (!placedStatic.current) {
        dotMaterial.uniforms.uIntro.value = 1;
        updatePlanets(0, 0, () => 1);
        placedStatic.current = true;
      }
      return;
    }
    const time = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const uniforms = dotMaterial.uniforms;

    // Scroll hand-off: 0 while the globe is in view, 1 once it has mostly scrolled away.
    // Desktop (globe beside the copy): measured from the top of the page.
    // Phones/tablets (globe stacked below the copy): measured from the canvas itself, so the planets are
    // still there when the reader scrolls down to it.
    let scrollTarget: number;
    if (window.innerWidth >= STACKED_BELOW) {
      scrollTarget = clamp(window.scrollY / (window.innerHeight * SCROLL_RANGE), 0, 1);
    } else {
      const rect = state.gl.domElement.getBoundingClientRect();
      scrollTarget = clamp(-rect.top / (rect.height * SCROLL_RANGE), 0, 1);
    }
    scroll.current += (scrollTarget - scroll.current) * (1 - Math.exp(-dt * 6));
    const away = scroll.current;
    const globeScale = 1 - 0.1 * away;
    uniforms.uFade.value = 1 - 0.55 * away;

    // Intro: logo pops in, dots spiral into the globe, then planets glide out onto their orbits one by one
    if (logoRef.current) logoRef.current.scale.setScalar((0.7 + 0.3 * easeOutBack(clamp(time / LOGO_IN, 0, 1))) * (1 - 0.06 * away));
    uniforms.uIntro.value = clamp((time - DOTS_START) / DOTS_DURATION, 0, 1);
    uniforms.uTime.value = time;

    // Day and night: the key light slowly circles the scene
    const lightDir = daylightDir(DAYLIGHT_START + time * DAYLIGHT_SPEED, scratch.light);
    (uniforms.uLightDir.value as THREE.Vector3).copy(lightDir);
    keyLightRef.current?.position.copy(lightDir).multiplyScalar(KEY_LIGHT_DISTANCE);

    // Signal ripple: a ring of brighter dots travels out from the logo to the globe's edge, then rests
    const sinceFirst = time - RIPPLE_FIRST;
    const phase = sinceFirst >= 0 ? (sinceFirst % RIPPLE_PERIOD) / RIPPLE_DURATION : 2;
    const ripple = uniforms.uRipple.value as THREE.Vector2;
    if (phase < 1) {
      ripple.set(0.05 + RIPPLE_REACH * (1 - Math.pow(1 - phase, 1.6)), smoothstep(0, 0.08, phase) * Math.pow(1 - phase, 1.3) * (1 - away));
    } else ripple.set(0, 0);

    // Logo pulse: as the ripple leaves the logo, the rim lights up, a soft halo breathes out and the logo swells a touch
    const pulse = phase < 1 ? smoothstep(0, 0.16, phase) * (1 - smoothstep(0.16, 0.6, phase)) * (1 - away) : 0;
    if (haloRef.current) (haloRef.current.material as THREE.MeshBasicMaterial).opacity = PULSE_STRENGTH * pulse;
    if (rimRef.current) (rimRef.current.material as THREE.MeshBasicMaterial).color.copy(NAVY_COLOR).lerp(GLOW_COLOR, 0.65 * pulse);
    logoRef.current?.scale.multiplyScalar(1 + 0.012 * pulse);

    // A soft gleam travels around the logo's rim
    if (sweepRef.current) {
      sweepRef.current.rotation.z = -time * SWEEP_SPEED;
      (sweepRef.current.material as THREE.MeshBasicMaterial).opacity = 0.8 * clamp((time - LOGO_IN) / 0.6, 0, 1);
    }

    // Cursor field: where the pointer meets the globe, nearby dots lift and light up
    const c = cursor.current;
    const { ray, hit, sphere } = scratch;
    ray.origin.setFromMatrixPosition(state.camera.matrixWorld);
    ray.direction.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera).sub(ray.origin).normalize();
    sphere.radius = GLOBE_RADIUS * globeScale * fit;
    const onGlobe = c.inside && ray.intersectSphere(sphere, hit) !== null;
    if (onGlobe) {
      if (c.strength < 0.02) c.point.copy(hit);
      else c.point.lerp(hit, 1 - Math.exp(-dt * 14));
    }
    c.strength += ((onGlobe ? 1 : 0) - c.strength) * (1 - Math.exp(-dt * (onGlobe ? 7 : 3)));
    (uniforms.uCursor.value as THREE.Vector3).copy(c.point);
    uniforms.uCursorStrength.value = c.strength * (1 - away);
    // Globe: slow automatic turn + drag offset with inertia + a gentle lean toward the pointer;
    // scrolling away tilts it back and turns it a little further
    const d = drag.current;
    if (!d.active) {
      d.offY += d.vel * dt;
      d.vel *= Math.exp(-dt * SPIN_DAMPING);
      d.offX *= Math.exp(-dt * TILT_RETURN);
    }
    if (globeRef.current) {
      const g = globeRef.current;
      const targetY = time * 0.1 + d.offY + state.pointer.x * 0.12 + away * 0.9;
      const targetX = 0.2 + d.offX - state.pointer.y * 0.08 - away * 0.5;
      const follow = 1 - Math.exp(-dt * (d.active ? 14 : 4));
      g.rotation.y += (targetY - g.rotation.y) * follow;
      g.rotation.x += (targetX - g.rotation.x) * follow;
      g.scale.setScalar(globeScale);
    }

    // Planets: dragging the globe also carries the planets along their orbits and tilts their plane with it
    const follow = 1 - Math.exp(-dt * (d.active ? 14 : 4));
    planetPhase.current += (d.offY + state.pointer.x * 0.1 - planetPhase.current) * follow;
    if (systemRef.current) {
      const tiltTarget = d.offX * 0.35 - state.pointer.y * 0.03 - away * 0.3; // kept small so the planets stay clear of the logo
      systemRef.current.rotation.x += (tiltTarget - systemRef.current.rotation.x) * follow;
    }
    updatePlanets(
      time,
      dt,
      (i) => easeOutCubic(clamp((time - PLANETS_START - i * PLANET_STAGGER) / PLANETS_DURATION, 0, 1)),
      away,
      planetPhase.current
    );
  });

  return (
    <group ref={rootRef}>
      {/* Lights: only the planets are lit materials; the dot shader follows the same (moving) key-light direction */}
      <ambientLight intensity={0.55} />
      <directionalLight ref={keyLightRef} position={KEY_LIGHT_START} intensity={2.6} color="#FFFFFF" />
      <directionalLight position={[140, -60, -160]} intensity={1.1} color="#5FC3F5" />

      {/* Dotted globe (depth-tested against the logo disc: near dots cross over it, far dots pass behind) */}
      <group ref={globeRef} rotation={[0.2, 0, 0]}>
        <points geometry={globeGeometry} material={dotMaterial} />
      </group>

      {/* Planets: three nested shells around the logo */}
      <group ref={systemRef}>
        {PLANETS.map((pl, i) => {
          const assets = planetAssets[i];
          return (
            <group key={i} ref={(g) => { planetRefs.current[i] = g; }} scale={reduceMotion ? 1 : 0.001}>
              <group rotation={[0, 0, pl.axialTilt]}>
                <mesh ref={(m) => { bodyRefs.current[i] = m; }}>
                  <sphereGeometry args={[pl.size, 48, 32]} />
                  <meshStandardMaterial map={assets.surface} roughness={pl.kind === 'ocean' ? 0.55 : 0.85} metalness={0} fog={false} />
                </mesh>
                {assets.clouds && (
                  <mesh ref={(m) => { cloudRefs.current[i] = m; }} scale={1.035}>
                    <sphereGeometry args={[pl.size, 48, 32]} />
                    <meshStandardMaterial map={assets.clouds} transparent depthWrite={false} roughness={1} metalness={0} fog={false} />
                  </mesh>
                )}
                {/* atmosphere rim */}
                <mesh scale={1.14}>
                  <sphereGeometry args={[pl.size, 32, 24]} />
                  <primitive object={assets.atmosphere} attach="material" />
                </mesh>
                {assets.ring && pl.ring && (
                  <mesh geometry={assets.ring.geometry} rotation={[pl.ring.tilt, 0, 0]}>
                    <meshStandardMaterial map={assets.ring.texture} transparent side={THREE.DoubleSide} depthWrite={false} roughness={1} metalness={0} fog={false} />
                  </mesh>
                )}
                {pl.moons?.map((moon, k) => (
                  <group key={k} rotation={[moon.tilt, 0, 0]}>
                    <group ref={(m) => { moonRefs.current[i][k] = m; }}>
                      <mesh position={[pl.size * moon.distance, 0, 0]}>
                        <sphereGeometry args={[pl.size * moon.size, 24, 16]} />
                        <meshStandardMaterial map={moonTexture} color="#E2E8EE" roughness={0.95} metalness={0} fog={false} />
                      </mesh>
                    </group>
                  </group>
                ))}
                {/* invisible, slightly larger hit area so small planets are easy to hover */}
                <mesh
                  scale={2.6}
                  onPointerOver={(e) => { if (e.nativeEvent.pointerType !== 'touch') hovered.current = i; }}
                  onPointerOut={() => { if (hovered.current === i) hovered.current = -1; }}
                >
                  <sphereGeometry args={[pl.size, 12, 8]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>

      {/* Logo: an opaque disc at the centre that writes depth, so the globe and planets pass in front of and behind it */}
      <group ref={logoRef} scale={reduceMotion ? 1 : 0.7}>
        <mesh>
          <ringGeometry args={[LOGO_RADIUS, LOGO_RADIUS + 3.2, 128]} />
          <meshBasicMaterial color="#FFFFFF" side={THREE.DoubleSide} fog={false} toneMapped={false} />
        </mesh>
        {/* soft halo that breathes out from the rim with each signal pulse */}
        <mesh ref={haloRef} geometry={halo.geometry} position={[0, 0, 0.02]}>
          <meshBasicMaterial map={halo.texture} color={DOT_GLOW} transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} fog={false} toneMapped={false} />
        </mesh>
        <mesh ref={rimRef} position={[0, 0, 0.05]}>
          <ringGeometry args={[LOGO_RADIUS - 0.4, LOGO_RADIUS + 0.6, 128]} />
          <meshBasicMaterial color={NAVY} side={THREE.DoubleSide} fog={false} toneMapped={false} />
        </mesh>
        {/* gleam travelling around the navy rim */}
        <mesh ref={sweepRef} geometry={sweep.geometry} position={[0, 0, 0.1]}>
          <meshBasicMaterial map={sweep.texture} color="#DFF6FF" transparent opacity={reduceMotion ? 0.8 : 0} depthWrite={false} fog={false} toneMapped={false} />
        </mesh>
        <mesh>
          <circleGeometry args={[LOGO_RADIUS, 128]} />
          {logoTexture ? (
            <meshBasicMaterial key="logo" map={logoTexture} side={THREE.DoubleSide} fog={false} toneMapped={false} />
          ) : (
            <meshBasicMaterial key="blank" color="#FFFFFF" side={THREE.DoubleSide} fog={false} toneMapped={false} />
          )}
        </mesh>
      </group>
    </group>
  );
}
