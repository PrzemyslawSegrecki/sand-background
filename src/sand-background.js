/**
 * sand-background — an animated background of twinkling sand grains (canvas, no dependencies).
 *
 * Usage:
 *   import { createSandBackground } from 'sand-background';
 *   const sand = createSandBackground({ theme: 'light' });
 *   sand.setTheme('dark');
 *
 * MIT License
 */

/* ======================================================================
 * SETTINGS — everything you can change lives here.
 * Override any value with createSandBackground({ ... }).
 * ==================================================================== */
// Each flow preset has a matching monochrome or tinted counterpart for theme switching.
function dust(theme, dark, light, flow, overrides) {
  return {
    theme, motion: 'flow', layers: 3, density: 0.01, maxGrains: 12000,
    themes: {
      dark: { background: '#000000', grain: dark },
      light: { background: '#ffffff', grain: light },
    },
    wind: { x: 0.02, y: 0, jitter: 0.03 },
    size: { small: [0.8, 1.4], large: [1.4, 2.2], largeChance: 0.09 },
    opacity: { min: 0.12, range: 0.28 },
    flicker: { min: 0.65, speed: [0.3, 1.1] },
    bottomBias: 1.25, flow, ...overrides,
  };
}

export const PRESETS = {
  sirocco: dust('dark', [255, 188, 78], [134, 83, 24],
    { turbulence: 1.15, scale: 310, speed: 48, contrast: 0.95, streams: 3 },
    { density: 0.012, fadeTop: 0.5, glow: 0.3, variation: 0.18 }),
  silver: dust('dark', [230, 230, 230], [80, 80, 80],
    { turbulence: 0.65, scale: 420, speed: 26, contrast: 0.85, streams: 2 },
    { bottomBias: 1, glow: 0.25, density: 0.008 }),
  aurora: dust('dark', [111, 224, 255], [21, 95, 137],
    { turbulence: 1.5, scale: 240, speed: 64, contrast: 0.9, streams: 4 },
    { variation: 0.45, fadeTop: 0.35, glow: 0.55, maxGrains: 10000 }),
  graphite: dust('light', [210, 210, 210], [75, 75, 75],
    { turbulence: 0.85, scale: 340, speed: 36, contrast: 0.9, streams: 3 },
    { bottomBias: 1.1 }),
  mist: dust('light', [185, 185, 185], [125, 125, 125],
    { turbulence: 0.4, scale: 500, speed: 18, contrast: 0.7, streams: 2 },
    { density: 0.007, bottomBias: 1, opacity: { min: 0.1, range: 0.22 } }),
  ink: dust('light', [160, 186, 255], [26, 43, 74],
    { turbulence: 1.35, scale: 220, speed: 55, contrast: 1, streams: 2 },
    { density: 0.0085, fadeTop: 0.3, variation: 0.12 }),
  horizon: {
    themes: {
      dark: { background: '#0b0701', grain: [255,190,75], opacity: 1 }
    },
    density: 0.012,
    bottomBias: 1.4,
    size: {
      small: [1,1.7],
      large: [1.7,2.1],
      largeChance: 0.12
    },
    opacity: {
      min: 0.07,
      range: 0.2
    },
    flicker: {
      min: 0.45,
      speed: [0.4,1.2]
    },
    gusts: {
      strength: 0.25,
      size: 420,
      speed: 90,
      sway: 0.2
    },
    layers: 3,
    fadeTop: 0.55,
    gradient: 0.42,
    variation: 0.22,
    glow: 0.24,
    maxGrains: 12000
  },
  gold: {
    themes: {
      dark: { background: '#0b0701', grain: [255,190,75], opacity: 1 }
    },
    density: 0.009,
    bottomBias: 1.6,
    size: {
      small: [0.8,1.4],
      large: [1.4,1.9],
      largeChance: 0.08
    },
    opacity: {
      min: 0.07,
      range: 0.2
    },
    flicker: {
      min: 0.45,
      speed: [0.4,1.2]
    },
    gusts: {
      strength: 0.25,
      size: 420,
      speed: 90,
      sway: 0.2
    },
    layers: 3,
    variation: 0.32,
    glow: 0.5,
    maxGrains: 10000
  },
  dunes: {
    theme: 'light',
    density: 0.004,
    bottomBias: 2.5,
    wind: {
      x: 0.08,
      y: 0,
      jitter: 0.03
    },
    gusts: {
      strength: 0.55,
      size: 370,
      speed: 120,
      sway: 0.15
    },
    opacity: {
      min: 0.15,
      range: 0.4
    },
    flicker: {
      min: 0.6,
      speed: [0.3,0.8]
    },
    layers: 2,
    variation: 0.25,
    waves: 0.35
  },
  embers: {
    themes: {
      dark: { background: '#100707', grain: [255,120,48], opacity: 1 }
    },
    density: 0.0015,
    motion: 'storm',
    shape: 'auto',
    roundFrom: 1.5,
    size: {
      small: [0.6,1.2],
      large: [1.5,3],
      largeChance: 0.14
    },
    wind: {
      x: 0.04,
      y: -0.19,
      jitter: 0.09
    },
    swirls: {
      count: 2,
      radius: 120,
      strength: 0.7,
      life: [4,8]
    },
    bottomBias: 2.4,
    layers: 3,
    variation: 0.4,
    glow: 0.85,
    trails: 0.55
  },
  calm: {
    themes: {
      dark: { background: '#091423', grain: [181,214,255], opacity: 1 }
    },
    density: 0.002,
    motion: 'drift',
    bottomBias: 1.2,
    flicker: {
      min: 0.55,
      speed: [0.2,0.7]
    },
    wind: {
      x: 0.01,
      y: -0.01,
      jitter: 0.02
    },
    opacity: {
      min: 0.16,
      range: 0.35
    },
    layers: 2,
    variation: 0.18
  }
};

export const DEFAULTS = {
  layers: 1,      // Depth planes, from distant dust to nearby grains
  variation: 0,   // Colour spread around the active theme's grain colour
  gradient: 0,    // Background darkening at the top
  fadeTop: 0,     // Fraction of the screen over which the dust fades in
  glow: 0,
  waves: 0,
  pointer: 0,
  parallax: 0,
  trails: 0,
  maxGrains: 0,   // Zero keeps the original uncapped density

  /** Initial theme: a key of `themes`. */
  theme: 'dark',

  /** Themes: page background colour, grain colour (r, g, b) and an opacity multiplier. */
  themes: {
    dark: { background: '#180f01', grain: [255, 196, 60], opacity: 1 },
    light: { background: '#f6ecd6', grain: [150, 95, 10], opacity: 1.3 },
  },

  /** Grains per screen pixel (higher = denser). */
  density: 0.003,

  /** Grain size in px. `largeChance` is the share of larger grains (0–1). */
  size: { small: [0.6, 1.2], large: [1.2, 2.0], largeChance: 0.1 },

  /**
   * Grain shape:
   *  'square' — squares, the fastest (small ones look like dots anyway),
   *  'round'  — circles, slower,
   *  'auto'   — only grains larger than `roundFrom` px are round, small ones are squares.
   */
  shape: 'square',
  roundFrom: 2.5,

  /** Grain opacity: min + random up to `range`. Grains lower on the screen are brighter. */
  opacity: { min: 0.25, range: 0.6 },

  /** How strongly grains gather at the bottom of the screen (1 = evenly, higher = more at the bottom). */
  bottomBias: 1.8,

  /** Twinkling: the darkest level (0–1) and the speed range. */
  flicker: { min: 0.1, speed: [0.5, 2.0] },

  /** Grain drift in px per frame. `x` > 0 = wind to the right. */
  wind: { x: 0.03, y: 0, jitter: 0.05 },

  /**
   * Motion type:
   *  'drift' — every grain drifts on its own at a steady pace (fully random),
   *  'flow'  — independently drifting ribbons of curl noise,
   *  'gusts' — gusts of wind travel across the screen and push grains in groups,
   *  'storm' — gusts blow from both sides and collide (spilling up and down),
   *            and small swirls appear here and there for a while.
   * Gusts and swirls move grains like a fluid flow: no clumps and no empty patches,
   * also at the edges and in the corners of the screen.
   */
  motion: 'gusts',
  flow: { turbulence: 1, scale: 300, speed: 40, contrast: 0.85, streams: 3 },

  /**
   * Gusts (for motion: 'gusts' and 'storm'):
   *  strength — grain speed in the middle of a gust (px per frame),
   *  size     — gust length (px); it also sets how many gusts there are at once,
   *  speed    — how fast a gust travels across the screen (px per second),
   *  sway     — how slanted gusts are (0 = horizontal only).
   * With 'gusts' the direction follows `wind.x` (right when 0); with 'storm' it is random, left or right.
   */
  gusts: { strength: 0.6, size: 320, speed: 140, sway: 0.35 },

  /**
   * Swirls (motion: 'storm' only):
   *  count    — how many swirls at once,
   *  radius   — swirl radius (px),
   *  strength — spin speed at the strongest point (px per frame),
   *  life     — swirl lifetime in seconds [min, max]; it spins up and dies down smoothly.
   */
  swirls: { count: 3, radius: 140, strength: 1, life: [4, 9] },

  /**
   * Grain lifetime in seconds [min, max]. A grain fades out smoothly and reappears elsewhere
   * according to `bottomBias`, so the bottom stays denser all the time, even with vertical wind.
   * The background looks "mid-motion" from the very first frame.
   */
  life: [6, 16],

  /** Pixel density cap (2 = sharp on Retina without excessive load). */
  maxPixelRatio: 2,

  /** Canvas layer. It must sit below the page content. */
  zIndex: -1,

  /** Where to add the canvas. */
  container: null, // null = document.body

  /** Whether to set the background colour on <html>. Turn off if you set it yourself in CSS. */
  setPageBackground: true,

  /** Whether to show a still background when the system "reduce motion" setting is on. */
  respectReducedMotion: true,
};

/* ====================================================================== */

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

function merge(base, extra) {
  const out = { ...base };
  for (const [key, value] of Object.entries(extra || {})) {
    if (key === '__proto__') continue;
    out[key] = isObject(value) && isObject(base[key]) ? merge(base[key], value) : value;
  }
  return out;
}

const rand = (min, max) => min + Math.random() * (max - min);

/** Motion is measured in px per frame; we assume the usual 60 frames per second. */
const FPS = 60;

/** Fade-in / fade-out time of a grain (in frames, at most 1/3 of its life). */
const FADE = FPS;

/** Wraps a position horizontally: a grain leaves past an edge (±2 px) and comes back on the other side. */
function wrap(value, length) {
  const period = length + 4;
  return ((((value + 2) % period) + period) % period) - 2;
}

const SHAPES = ['square', 'round', 'auto'];
const MOTIONS = ['drift', 'gusts', 'storm', 'flow'];

/** Expand a preset before applying caller overrides. */
export function resolveOptions({ preset, ...options } = {}) {
  if (preset !== undefined && !Object.hasOwn(PRESETS, preset)) {
    throw new Error(`sand-background: unknown preset "${preset}"`);
  }
  const base = merge(DEFAULTS, PRESETS[preset]);
  return checkConfig(copyOptions(merge(base, options)));
}

function copyOptions({ container, ...options }) {
  return { ...structuredClone(options), container };
}

function checkConfig(config) {
  const { turbulence, scale, speed, contrast, streams } = config.flow || {};
  if (![turbulence, scale, speed, contrast].every(Number.isFinite) ||
      turbulence < 0 || turbulence > 3 || scale < 80 || scale > 1000 ||
      speed < 0 || speed > 200 || contrast < 0 || contrast > 1 ||
      !Number.isInteger(streams) || streams < 1 || streams > 6) {
    throw new RangeError('sand-background: invalid flow settings');
  }
  if (!Number.isInteger(config.layers) || config.layers < 1 || config.layers > 8 ||
      !Number.isInteger(config.maxGrains) || config.maxGrains < 0 ||
      !Number.isFinite(config.gusts.size) || config.gusts.size <= 0) {
    throw new RangeError('sand-background: invalid layers, maxGrains or gust size');
  }
  for (const key of ['variation', 'gradient', 'fadeTop', 'glow', 'waves', 'pointer', 'parallax', 'trails']) {
    if (!(Number.isFinite(config[key]) && config[key] >= 0 && config[key] <= 1)) {
      throw new RangeError(`sand-background: ${key} must be between 0 and 1`);
    }
  }
  if (!config.themes[config.theme]) {
    throw new Error(`sand-background: unknown theme "${config.theme}"`);
  }
  if (!SHAPES.includes(config.shape)) {
    throw new Error(`sand-background: unknown shape "${config.shape}" (allowed: ${SHAPES.join(', ')})`);
  }
  if (!MOTIONS.includes(config.motion)) {
    throw new Error(`sand-background: unknown motion "${config.motion}" (allowed: ${MOTIONS.join(', ')})`);
  }
  return config;
}

/**
 * Creates the background and starts it right away.
 * @param {Partial<typeof DEFAULTS>} options
 */
export function createSandBackground(options = {}) {
  let cfg = resolveOptions(options);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  });
  (cfg.container || document.body).prepend(canvas);
  const ctx = canvas.getContext('2d');

  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let grains = [];
  let flows = [];
  let paintOrder = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let running = false;
  let theme = null;

  let lastTime = null;
  let elapsed = 0;
  let palette = [];
  let halo;
  let scrollOffset = 0;
  let previousScroll = window.scrollY;
  const cursor = { x: 0, y: 0, power: 0 };
  const page = document.documentElement.style;
  const originalBackground = page.backgroundColor;
  let ownsBackground = false;

  function onPointer(event) {
    if (!running || !cfg.pointer || isStatic()) return;
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    cursor.power = 1;
  }

  const isStatic = () => cfg.respectReducedMotion && motionQuery.matches;

  function applyTheme() {
    theme = cfg.themes[cfg.theme];
    canvas.style.zIndex = String(cfg.zIndex);
    canvas.style.backgroundImage = cfg.gradient && cfg.setPageBackground
      ? `linear-gradient(rgba(0,0,0,${cfg.gradient}), transparent)` : '';
    if (cfg.setPageBackground) page.backgroundColor = theme.background;
    else if (ownsBackground) page.backgroundColor = originalBackground;
    ownsBackground = cfg.setPageBackground;

    const [r, g, b] = theme.grain;
    palette = Array.from({ length: 9 }, (_, i) => {
      const shift = (i - 4) * cfg.variation;
      return `rgb(${r + shift * 12},${g + shift * 25},${b + shift * 42})`;
    });
    if (cfg.glow) {
      halo = document.createElement('canvas');
      halo.width = halo.height = 32;
      const brush = halo.getContext('2d');
      const light = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
      light.addColorStop(0, palette[4]);
      light.addColorStop(1, `rgba(${r},${g},${b},0)`);
      brush.fillStyle = light;
      brush.fillRect(0, 0, 32, 32);
    }
  }

  function createGrains(preserve = false) {
    const oldWidth = width;
    const oldHeight = height;
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxPixelRatio);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!preserve || !oldWidth || !oldHeight) {
      grains = [];
      createFlows();
    } else {
      for (const p of [...grains, ...flows]) {
        p.x *= width / oldWidth;
        p.y *= height / oldHeight;
      }
      createFlows(true);
    }
    const target = Math.round(width * height * cfg.density);
    if (!Number.isSafeInteger(target)) throw new RangeError('sand-background: invalid density');
    const count = Math.max(0, Math.min(target, cfg.maxGrains || Infinity));
    if (grains.length > count) grains.length = count;
    while (grains.length < count) {
      const p = spawn({});
      // Start mid-life: the grain has already "lived" for a random time and drifted that far,
      // so from the first frame the layout matches the one in motion.
      p.age = Math.floor(Math.random() * p.life);
      if (!isStatic()) move(p, p.age);
      grains.push(p);
    }
    paintOrder = cfg.variation ? [...grains].sort((a, b) => a.tint - b.tint) : grains;
  }

  /** A new grain (or a respawned one) at a random spot, denser at the bottom. */
  function spawn(p) {
    const { size, flicker, wind, life } = cfg;
    const range = Math.random() < size.largeChance ? size.large : size.small;
    p.x = Math.random() * width;
    p.y = height * (1 - Math.random() ** cfg.bottomBias);
    const layer = cfg.layers === 1 ? 0 : Math.floor(Math.random() * cfg.layers) / (cfg.layers - 1) - 0.5;
    p.scale = 1 + layer;
    p.size = rand(range[0], range[1]) * (1 + layer * 0.65);
    if (cfg.motion === 'flow') p.stream ??= Math.random();
    // Keep a grain's colour across respawns to batch canvas style changes.
    p.tint ??= Math.floor(Math.random() * 9);
    p.shade = Math.random();
    p.phase = Math.random() * Math.PI * 2;
    p.speed = rand(flicker.speed[0], flicker.speed[1]);
    p.vx = wind.x + rand(-wind.jitter, wind.jitter);
    p.vy = wind.y + rand(-wind.jitter, wind.jitter) * 0.4;
    p.life = Math.max(1, Math.round(rand(life[0], life[1]) * FPS));
    p.age = 0;
    return p;
  }

  /** Moves a grain. Horizontally it wraps to the other side; past the top or bottom edge it
   *  respawns according to `bottomBias`, so vertical wind does not carry the dense band to the top. */
  function move(p, frames, dx = 0, dy = 0) {
    p.x = wrap(p.x + (p.vx * frames + dx) * p.scale, width);
    p.y += (p.vy * frames + dy) * p.scale;
    if (p.y > height + 2 || p.y < -2) spawn(p);
  }

  /* ---------- Gusts and swirls ----------
   * Air motion is an incompressible flow (derived from a stream function): wherever a gust
   * carries grains away, others flow in from the sides. So no clumps and no empty patches form,
   * and gusts from opposite sides collide and spill sideways.
   * Horizontally the flow continues across the edge (the screen wraps like the grains do), and
   * the top and bottom edges act as mirrors, so nothing flows off the screen. */

  /** Shared horizontal period: the same as for wrapping grains. */
  const period = () => width + 4;

  /** Shortest horizontal distance, taking the screen wrap into account. */
  function offsetX(x, fx) {
    const w = period();
    const d = x - fx;
    return d - w * Math.round(d / w);
  }

  /** A new gust: an elongated stream that travels in its direction, builds up and fades. */
  function spawnGust(f) {
    const { size, sway } = cfg.gusts;
    f.kind = 'gust';
    f.rx = size * rand(0.4, 0.6);
    f.ry = size * rand(0.18, 0.3);
    f.x = Math.random() * period();
    f.y = height > 2 * f.ry ? rand(f.ry, height - f.ry) : height / 2;
    const windDir = cfg.wind.x < 0 ? Math.PI : 0;
    const base = cfg.motion === 'storm' ? (Math.random() < 0.5 ? 0 : Math.PI) : windDir;
    f.angle = base + rand(-1, 1) * sway * 0.7;
    f.cos = Math.cos(f.angle);
    f.sin = Math.sin(f.angle);
    f.life = Math.max(1, Math.round(rand(2.5, 6) * FPS));
    f.age = 0;
    return f;
  }

  /** A new swirl at a random spot, spinning in a random direction. */
  function spawnSwirl(f) {
    const { radius, life } = cfg.swirls;
    f.kind = 'swirl';
    f.radius = radius * rand(0.6, 1.3);
    f.x = Math.random() * period();
    f.y = height * (1 - Math.random() ** cfg.bottomBias);
    f.y = Math.min(Math.max(f.y, f.radius * 0.5), height - f.radius * 0.5);
    f.spin = Math.random() < 0.5 ? -1 : 1;
    f.life = Math.max(1, Math.round(rand(life[0], life[1]) * FPS));
    f.age = 0;
    return f;
  }

  function createFlows(preserve = false) {
    if (!preserve) flows = [];
    if (cfg.motion === 'drift' || cfg.motion === 'flow') return;
    const { size } = cfg.gusts;
    const area = period() * height;
    const gustCount = Math.min(96, Math.max(2, Math.round((area / (size * size * 1.5)) * (cfg.motion === 'storm' ? 1.5 : 1))));
    const swirlCount = cfg.motion === 'storm' ? Math.max(0, Math.round(cfg.swirls.count)) : 0;
    const old = flows;
    flows = [];
    const gusts = old.filter(f => f.kind === 'gust');
    const swirls = old.filter(f => f.kind === 'swirl');
    for (let i = 0; i < gustCount + swirlCount; i++) {
      const retained = i < gustCount ? gusts[i] : swirls[i - gustCount];
      if (retained) {
        flows.push(retained);
        continue;
      }
      const f = i < gustCount ? spawnGust({}) : spawnSwirl({});
      f.age = Math.floor(Math.random() * f.life);
      flows.push(f);
    }
  }

  function updateFlows(dt) {
    const step = cfg.gusts.speed * dt / FPS;
    for (const f of flows) {
      if ((f.age += dt) >= f.life) (f.kind === 'gust' ? spawnGust : spawnSwirl)(f);
      if (f.kind === 'gust') {
        f.x += f.cos * step;
        f.y += f.sin * step * 0.3;
        f.power = cfg.gusts.strength * Math.sin((Math.PI * f.age) / f.life);
      } else {
        f.x += cfg.wind.x * dt;
        f.y += cfg.wind.y * dt;
        f.power = cfg.swirls.strength * Math.sin((Math.PI * f.age) / f.life);
      }
      f.x = ((f.x % period()) + period()) % period();
    }
  }

  /** Adds to `out` the velocity a gust or swirl gives at point (x, y). `sy` = -1 for a mirror image. */
  function addFlow(f, x, y, sy, out) {
    const ox = offsetX(x, f.x);
    const oy = y - f.y;
    let vx = 0;
    let vy = 0;
    if (f.kind === 'gust') {
      const along = ox * f.cos + oy * f.sin;
      const across = -ox * f.sin + oy * f.cos;
      if (Math.abs(along) > 3 * f.rx || Math.abs(across) > 3 * f.ry) return;
      const e = f.power * Math.exp(-((along * along) / (f.rx * f.rx) + (across * across) / (f.ry * f.ry)));
      const ua = e * (1 - (2 * across * across) / (f.ry * f.ry));
      const uc = (e * 2 * across * along) / (f.rx * f.rx);
      vx = ua * f.cos - uc * f.sin;
      vy = ua * f.sin + uc * f.cos;
    } else {
      const d2 = ox * ox + oy * oy;
      if (d2 < 1 || d2 > f.radius * f.radius) return;
      const d = Math.sqrt(d2);
      const q = d / f.radius;
      const k = (f.power * 4 * q * (1 - q)) / d;
      vx = -oy * f.spin * k;
      vy = ox * f.spin * k;
    }
    out.x += vx;
    out.y += vy * sy;
  }

  const flowVelocity = { x: 0, y: 0 };

  /** Air velocity at a point: the sum of gusts and swirls plus their mirror images at the top and bottom edges. */
  function airAt(x, y) {
    const v = flowVelocity;
    v.x = 0;
    v.y = 0;
    for (const f of flows) {
      addFlow(f, x, y, 1, v);
      addFlow(f, x, -y, -1, v);
      addFlow(f, x, 2 * height - y, -1, v);
    }
    return v;
  }

  // Sample dense fields on a grid. Adjacent grains share the same flow calculations.
  let grid = new Float32Array(0);
  let columns, rows, cellX, cellY;

  function sampleFlows() {
    const spacing = Math.max(6, Math.min(24, cfg.gusts.size / 12,
      cfg.motion === 'storm' ? cfg.swirls.radius / 5 : Infinity));
    columns = Math.ceil(period() / spacing) + 1;
    rows = Math.ceil(height / spacing) + 1;
    if (columns * rows >= grains.length / 2 || !height) return false;
    cellX = period() / (columns - 1);
    cellY = height / (rows - 1);
    if (grid.length !== columns * rows * 2) grid = new Float32Array(columns * rows * 2);
    let index = 0;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        const v = airAt(i * cellX - 2, j * cellY);
        grid[index++] = v.x;
        grid[index++] = v.y;
      }
    }
    return true;
  }

  // A random Fourier stream function per ribbon. Integer horizontal frequencies
  // wrap seamlessly. Sine modes vanish at both walls, so the curl is tangent there.
  const ribbons = [];
  let distance = 0;
  let sinY = new Float32Array(0);
  let cosY = new Float32Array(0);
  let bends = new Float32Array(0);
  let stride = 2;

  function newRibbon(index) {
    const direction = index % 2 ? -1 : 1;
    return {
      drift: direction * rand(0.65, 1.15),
      phase: rand(0, 2 * Math.PI),
      modes: [1, 1.6, 2.7, 4.1].map(frequency => ({
        frequency, aspect: rand(0.65, 1.45), phase: rand(0, 2 * Math.PI),
        speed: rand(0.65, 1.35),
      })),
    };
  }

  function sampleRibbons(dt) {
    const { scale, speed, streams, turbulence, contrast } = cfg.flow;
    distance += speed * dt / FPS;
    // Bound the cost of the field even at 4K with six streams.
    const spacing = Math.max(10, Math.min(28, scale / 14), Math.sqrt(period() * height * streams / 24000));
    columns = Math.ceil(period() / spacing) + 1;
    rows = Math.max(2, Math.ceil(height / spacing) + 1);
    cellX = period() / (columns - 1);
    cellY = (height || 1) / (rows - 1);
    stride = 3;
    const length = columns * rows * stride * streams;
    if (grid.length !== length) grid = new Float32Array(length);
    else grid.fill(0);

    if (sinY.length !== rows) {
      sinY = new Float32Array(rows);
      cosY = new Float32Array(rows);
    }
    if (bends.length !== columns) bends = new Float32Array(columns);

    for (let s = 0; s < streams; s++) {
      const ribbon = ribbons[s] ??= newRibbon(s);
      const offset = s * columns * rows * stride;
      const travel = distance * ribbon.drift;
      for (const mode of ribbon.modes) {
        const wavelength = 2.8 * scale / mode.frequency;
        const kx = 2 * Math.PI * Math.max(1, Math.round(period() / wavelength)) / period();
        const ky = Math.PI * Math.max(1, Math.round(3 * height * mode.aspect / wavelength)) / (height || 1);
        const amplitude = 1.6 / (Math.hypot(kx, ky) * Math.sqrt(mode.frequency));
        const phase = mode.phase - travel * kx * mode.speed;
        for (let j = 0; j < rows; j++) {
          const y = ky * j * cellY;
          sinY[j] = Math.sin(y);
          cosY[j] = ky * Math.cos(y);
        }
        for (let i = 0; i < columns; i++) {
          const angle = kx * i * cellX + phase;
          const psi = amplitude * Math.sin(angle);
          const dx = amplitude * kx * Math.cos(angle);
          for (let j = 0, k = offset + i * stride; j < rows; j++, k += columns * stride) {
            const sin = sinY[j];
            // Velocity = (d psi / dy, -d psi / dx).
            grid[k] += turbulence * psi * cosY[j];
            grid[k + 1] -= turbulence * dx * sin;
            grid[k + 2] += psi * sin;
          }
        }
      }
      for (let i = 0; i < columns; i++) {
        const along = 2 * Math.PI * (i * cellX - travel) / period();
        bends[i] = 1.6 * Math.sin(along);
      }
      // Warped ridges travel independently. Their brightness adds at crossings.
      for (let j = 0, k = offset; j < rows; j++) {
        for (let i = 0; i < columns; i++, k += stride) {
          const bend = grid[k + 2] / scale;
          const phase = 7 * j * cellY / scale + 3.8 * bend + ribbon.phase + bends[i];
          const ridge = 0.5 + 0.5 * Math.cos(phase);
          grid[k] += ribbon.drift * speed / FPS;
          grid[k + 2] = 1 + contrast * (2.65 * ridge * ridge * ridge - 0.85);
        }
      }
    }
  }

  function interpolate(index, u, v) {
    const below = index + stride * columns;
    return (grid[index] * (1 - u) + grid[index + stride] * u) * (1 - v)
      + (grid[below] * (1 - u) + grid[below + stride] * u) * v;
  }

  function gridAt(x, y, stream = 0) {
    const u = (x + 2) / cellX;
    const v = Math.max(0, Math.min(height, y)) / cellY;
    const i = Math.min(columns - 2, Math.floor(u));
    const j = Math.min(rows - 2, Math.floor(v));
    const index = ((stream * rows + j) * columns + i) * stride;
    if (stride === 3) flowVelocity.density = interpolate(index + 2, u - i, v - j);
    flowVelocity.x = interpolate(index, u - i, v - j);
    flowVelocity.y = interpolate(index + 1, u - i, v - j);
    return flowVelocity;
  }

  function draw(dt = 0) {
    const still = isStatic();
    if (still) dt = 0;
    elapsed += dt / FPS;
    const t = elapsed;
    const scroll = window.scrollY;
    if (dt) {
      scrollOffset = (scrollOffset - (scroll - previousScroll) * cfg.parallax) * Math.exp(-dt / 16);
      cursor.power *= Math.exp(-dt / 12);
    }
    previousScroll = scroll;
    const minFlicker = cfg.flicker.min;
    const roundFrom = cfg.shape === 'round' ? 0 : cfg.shape === 'auto' ? cfg.roundFrom : Infinity;

    const { min: opacityMin, range: opacityRange } = cfg.opacity;
    const windy = flows.length > 0 && !still;
    if (windy) updateFlows(dt);
    const flowing = cfg.motion === 'flow';
    stride = 2;
    if (flowing) sampleRibbons(dt);
    const sampled = windy && dt && sampleFlows();
    ctx.fillStyle = palette[4];

    ctx.clearRect(0, 0, width, height);
    let tint = -1;
    for (const p of paintOrder) {
      let fade = 1;
      let vx = 0;
      let vy = 0;
      let density = 1;
      if (flowing) {
        const air = gridAt(p.x, p.y, Math.floor(p.stream * cfg.flow.streams));
        vx = air.x;
        vy = air.y;
        density = air.density;
      }
      if (!still) {
        if ((p.age += dt) >= p.life) spawn(p);
        if (windy && dt) {
          const air = sampled ? gridAt(p.x, p.y) : airAt(p.x, p.y);
          vx = air.x;
          vy = air.y;
        }
        if (cfg.pointer && cursor.power > 0.001) {
          const dx = p.x - cursor.x;
          const dy = p.y - cursor.y;
          const push = Math.max(0, 1 - (dx * dx + dy * dy) / 22500) * cursor.power * cfg.pointer * 0.06;
          vx += dx * push;
          vy += dy * push;
        }
        if (dt) move(p, dt, vx * dt, vy * dt);
        const fadeFrames = Math.min(FADE, p.life / 3);
        fade = Math.min(1, p.age / fadeFrames, (p.life - p.age) / fadeFrames);
      }
      // Grains lower on the screen are brighter — based on the current position.
      const depth = Math.min(1, Math.max(0, p.y / height));
      const alpha = (opacityMin + p.shade * opacityRange * (depth + 0.3)) * fade;
      const wave = still ? 1 : minFlicker + (1 - minFlicker) * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));
      const top = cfg.fadeTop ? Math.min(1, depth / cfg.fadeTop) : 1;
      const mask = 0.12 + 0.88 * top * top * (3 - 2 * top);
      const opacity = Math.min(1, alpha * wave * theme.opacity * mask * density);
      const x = p.x;
      let y = p.y;
      if (cfg.waves) {
        const phase = 2 * Math.PI * x / period();
        const swell = Math.sin(phase * 2 - t * 0.65) + 0.4 * Math.sin(phase * 5 + t * 0.45);
        y += cfg.waves * swell * Math.sin(depth * Math.PI) * Math.min(height * 0.14, 110);
      }
      if (!still && cfg.parallax) y += Math.tanh(scrollOffset / 120) * 60 * p.scale * Math.sin(depth * Math.PI);
      if (cfg.variation && p.tint !== tint) {
        tint = p.tint;
        ctx.fillStyle = palette[tint];
      }
      if (cfg.glow && p.shade > 0.85 && p.size > 1.4) {
        const radius = p.size * 3;
        ctx.globalAlpha = opacity * cfg.glow * 0.55;
        ctx.drawImage(halo, x - radius + p.size / 2, y - radius + p.size / 2, radius * 2, radius * 2);
      }
      if (!still && cfg.trails && Math.abs(vx + p.vx) + Math.abs(vy + p.vy) > 0.35) {
        for (let i = 1; i <= 4; i++) {
          ctx.globalAlpha = opacity * cfg.trails * (5 - i) / 6;
          ctx.fillRect(x - (vx + p.vx) * i * p.scale, y - (vy + p.vy) * i * p.scale, p.size, p.size);
        }
      }
      ctx.globalAlpha = opacity;
      if (p.size >= roundFrom) {
        const radius = p.size / 2;
        ctx.beginPath();
        ctx.arc(x + radius, y + radius, radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, p.size, p.size);
      }
    }
  }

  function loop(time) {
    // Preserve the original 60 Hz units and skip time spent in a background tab.
    const dt = lastTime === null ? 0 : Math.min(3, (time - lastTime) * FPS / 1000);
    lastTime = time;
    draw(dt);
    frame = running && !isStatic() ? requestAnimationFrame(loop) : 0;
  }

  function start() {
    lastTime = null;
    previousScroll = window.scrollY;
    running = true;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(loop);
  }

  function onResize() {
    createGrains(true);
    draw();
  }

  function onMotionChange() {
    if (running) start();
    else draw();
  }

  addEventListener('pointermove', onPointer, { passive: true });
  addEventListener('resize', onResize);
  motionQuery.addEventListener('change', onMotionChange);

  applyTheme();
  createGrains();
  start();

  return {
    canvas,

    /** Switches the theme, e.g. 'light' / 'dark'. */
    setTheme(name) {
      cfg = checkConfig(merge(cfg, { theme: name }));
      applyTheme();
      if (!frame) draw();
    },

    /** Changes any settings on the fly, e.g. update({ density: 0.005 }). */
    update(newOptions) {
      const next = Object.hasOwn(newOptions, 'preset')
        ? resolveOptions({ container: cfg.container, ...newOptions })
        : checkConfig(merge(cfg, newOptions));
      const rebuild = ['layers', 'size', 'wind', 'life', 'bottomBias', 'motion', 'gusts', 'swirls', 'flicker']
        .some(key => JSON.stringify(next[key]) !== JSON.stringify(cfg[key]));
      cfg = next;
      applyTheme();
      createGrains(!rebuild);
      draw();
      if (running) start();
    },

    /** Stops the animation; the background stays on screen. */
    pause() {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
    },

    /** Resumes the animation. */
    resume: start,

    /** Removes the background from the page. */
    destroy() {
      this.pause();
      removeEventListener('pointermove', onPointer);
      removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.remove();
      if (ownsBackground) page.backgroundColor = originalBackground;
    },

    /** Current settings (a copy). */
    get options() {
      return copyOptions(cfg);
    },
  };
}

export default createSandBackground;
