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
export const DEFAULTS = {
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
   *  'gusts' — gusts of wind travel across the screen and push grains in groups,
   *  'storm' — gusts blow from both sides and collide (spilling up and down),
   *            and small swirls appear here and there for a while.
   * Gusts and swirls move grains like a fluid flow: no clumps and no empty patches,
   * also at the edges and in the corners of the screen.
   */
  motion: 'gusts',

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
const MOTIONS = ['drift', 'gusts', 'storm'];

function checkConfig(config) {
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
  let cfg = checkConfig(merge(DEFAULTS, options));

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
  let width = 0;
  let height = 0;
  let frame = 0;
  let running = false;
  let theme = null;

  const isStatic = () => cfg.respectReducedMotion && motionQuery.matches;

  function applyTheme() {
    theme = cfg.themes[cfg.theme];
    canvas.style.zIndex = String(cfg.zIndex);
    if (cfg.setPageBackground) {
      // Background on <html>, not <body>: a <body> background would cover a canvas with z-index < 0.
      document.documentElement.style.backgroundColor = theme.background;
    }
  }

  function createGrains() {
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxPixelRatio);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createFlows();
    const count = Math.round(width * height * cfg.density);
    grains = Array.from({ length: count }, () => {
      const p = spawn({});
      // Start mid-life: the grain has already "lived" for a random time and drifted that far,
      // so from the first frame the layout matches the one in motion.
      p.age = Math.floor(Math.random() * p.life);
      if (!isStatic()) move(p, p.age);
      return p;
    });
  }

  /** A new grain (or a respawned one) at a random spot, denser at the bottom. */
  function spawn(p) {
    const { size, flicker, wind, life } = cfg;
    const range = Math.random() < size.largeChance ? size.large : size.small;
    p.x = Math.random() * width;
    p.y = height * (1 - Math.random() ** cfg.bottomBias);
    p.size = rand(range[0], range[1]);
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
    p.x = wrap(p.x + p.vx * frames + dx, width);
    p.y += p.vy * frames + dy;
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

  function createFlows() {
    flows = [];
    if (cfg.motion === 'drift') return;
    const { size } = cfg.gusts;
    const area = period() * height;
    const gustCount = Math.max(2, Math.round((area / (size * size * 1.5)) * (cfg.motion === 'storm' ? 1.5 : 1)));
    const swirlCount = cfg.motion === 'storm' ? Math.max(0, Math.round(cfg.swirls.count)) : 0;
    for (let i = 0; i < gustCount + swirlCount; i++) {
      const f = i < gustCount ? spawnGust({}) : spawnSwirl({});
      f.age = Math.floor(Math.random() * f.life);
      flows.push(f);
    }
  }

  function updateFlows() {
    const step = cfg.gusts.speed / FPS;
    for (const f of flows) {
      if (++f.age >= f.life) (f.kind === 'gust' ? spawnGust : spawnSwirl)(f);
      if (f.kind === 'gust') {
        f.x += f.cos * step;
        f.y += f.sin * step * 0.3;
        f.power = cfg.gusts.strength * Math.sin((Math.PI * f.age) / f.life);
      } else {
        f.x += cfg.wind.x;
        f.y += cfg.wind.y;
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

  function draw(time) {
    const still = isStatic();
    const t = time / 1000;
    const [r, g, b] = theme.grain;
    const minFlicker = cfg.flicker.min;
    const roundFrom = cfg.shape === 'round' ? 0 : cfg.shape === 'auto' ? cfg.roundFrom : Infinity;

    const { min: opacityMin, range: opacityRange } = cfg.opacity;
    const windy = flows.length > 0 && !still;
    if (windy) updateFlows();

    ctx.clearRect(0, 0, width, height);
    for (const p of grains) {
      let fade = 1;
      if (!still) {
        if (++p.age >= p.life) spawn(p);
        if (windy) {
          const air = airAt(p.x, p.y);
          move(p, 1, air.x, air.y);
        } else {
          move(p, 1);
        }
        const fadeFrames = Math.min(FADE, p.life / 3);
        fade = Math.min(1, p.age / fadeFrames, (p.life - p.age) / fadeFrames);
      }
      // Grains lower on the screen are brighter — based on the current position.
      const depth = Math.min(1, Math.max(0, p.y / height));
      const alpha = (opacityMin + p.shade * opacityRange * (depth + 0.3)) * fade;
      const wave = still ? 1 : minFlicker + (1 - minFlicker) * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));
      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, alpha * wave * theme.opacity)})`;
      if (p.size >= roundFrom) {
        const radius = p.size / 2;
        ctx.beginPath();
        ctx.arc(p.x + radius, p.y + radius, radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
  }

  function loop(time) {
    draw(time);
    frame = running && !isStatic() ? requestAnimationFrame(loop) : 0;
  }

  function start() {
    running = true;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(loop);
  }

  function onResize() {
    createGrains();
    if (!frame) draw(performance.now());
  }

  function onMotionChange() {
    if (running) start();
  }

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
      if (!frame) draw(performance.now());
    },

    /** Changes any settings on the fly, e.g. update({ density: 0.005 }). */
    update(newOptions) {
      cfg = checkConfig(merge(cfg, newOptions));
      applyTheme();
      createGrains();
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
      removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.remove();
      if (cfg.setPageBackground) document.documentElement.style.backgroundColor = '';
    },

    /** Current settings (a copy). */
    get options() {
      return merge(cfg, {});
    },
  };
}

export default createSandBackground;
