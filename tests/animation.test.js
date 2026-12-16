import { test } from 'node:test';
import assert from 'node:assert/strict';
import createSandBackground, { DEFAULTS, PRESETS, resolveOptions } from '../src/sand-background.js';

test('presets allow nested overrides without leaking settings', () => {
  assert.deepEqual(resolveOptions(), DEFAULTS);
  for (const preset of Object.keys(PRESETS)) {
    const options = resolveOptions({ preset, wind: { x: 0.12 } });
    assert.equal(options.wind.x, 0.12);
    assert.equal(options.wind.y, PRESETS[preset].wind?.y ?? DEFAULTS.wind.y);
    options.size.small[0] = 77;
    assert.notEqual(resolveOptions({ preset }).size.small[0], 77);
  }
  assert.throws(() => resolveOptions({ preset: 'unknown' }));
  assert.throws(() => resolveOptions({ layers: 0 }));
  assert.throws(() => resolveOptions({ glow: 2 }));
});

test('flow presets, overrides and limits', () => {
  for (const name of ['sirocco', 'silver', 'aurora', 'graphite', 'mist', 'ink']) {
    const cfg = resolveOptions({ preset: name, flow: { streams: 6 } });
    assert.equal(cfg.motion, 'flow');
    assert.equal(cfg.flow.streams, 6);
    assert.equal(cfg.flow.scale, PRESETS[name].flow.scale);
    assert.equal(cfg.themes.dark.background, '#000000');
    assert.equal(cfg.themes.light.background, '#ffffff');
  }
  for (const flow of [{ streams: 0 }, { streams: 1.5 }, { streams: 7 }, { scale: 0 },
    { speed: -1 }, { contrast: 1.2 }, { turbulence: Infinity }]) {
    assert.throws(() => resolveOptions({ motion: 'flow', flow }), RangeError);
  }
});

// Drive the real animation loop with a deterministic clock and a recording canvas.
test('drift, pause, resize and reduced motion', t => {
  t.mock.method(Math, 'random', () => 0.5);
  const events = new EventTarget();
  const motion = new EventTarget();
  const paints = [];
  let tick;
  const ctx = {
    setTransform() {},
    clearRect() { paints.length = 0; },
    fillRect(x, y) { paints.push([x, y]); },
  };
  const page = { backgroundColor: 'white' };
  Object.assign(globalThis, {
    window: { innerWidth: 1000, innerHeight: 500, scrollY: 0 },
    document: {
      documentElement: { style: page },
      body: { prepend() {} },
      createElement: () => ({ getContext: () => ctx, setAttribute() {}, style: {}, remove() {} }),
    },
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events),
    matchMedia: () => motion,
    requestAnimationFrame(fn) { tick = fn; return 1; },
    cancelAnimationFrame() { tick = null; },
  });
  for (const fps of [30, 60, 120]) {
    const sand = createSandBackground({
      motion: 'drift', wind: { x: 0.5, jitter: 0 }, life: [100, 100], maxGrains: 3,
    });
    tick(0);
    const start = paints[0][0];
    for (let i = 1; i <= fps; i++) tick(i * 1000 / fps);
    assert.ok(Math.abs((paints[0][0] - start + 1004) % 1004 - 30) < 1e-6);
    sand.pause();
    sand.update({ maxGrains: 2 });
    assert.equal(tick, null);
    assert.equal(paints.length, 2);
    const x = paints[0][0];
    window.innerWidth = 800;
    events.dispatchEvent(new Event('resize'));
    assert.equal(paints[0][0], x * 0.8);
    window.innerWidth = 1000;
    motion.matches = true;
    sand.resume();
    const render = tick;
    tick = null;
    render(1500);
    assert.equal(tick, null);
    assert.equal(paints.length, 2);
    motion.matches = false;
    sand.destroy();
    assert.equal(page.backgroundColor, 'white');
  }

  const sand = createSandBackground({ preset: 'graphite', maxGrains: 20 });
  tick(0);
  const initial = paints[0][0];
  tick(16);
  assert.notEqual(paints[0][0], initial);
  for (const motion of ['gusts', 'flow', 'drift', 'flow']) {
    sand.update({ motion, flow: { streams: 6 } });
    tick(0);
    tick(30);
    assert.equal(paints.length, 20);
    assert.ok(paints.flat().every(Number.isFinite));
  }
  sand.destroy();
});
