<p align="center">
  <img src="assets/logo.svg" width="96" alt="sand-background logo">
</p>

<h1 align="center">sand-background</h1>

<p align="center">
  An animated background of twinkling sand grains, drawn on <code>&lt;canvas&gt;</code>.<br>
  11 presets, four motion modes, light and dark themes, zero dependencies.
</p>

<p align="center">
  <a href="https://przemyslawsegrecki.github.io/sand-background/demo/"><b>Live demo &amp; configurator</b></a> ·
  <a href="https://przemyslawsegrecki.github.io/sand-background/demo/example.html">Minimal example</a> ·
  <a href="https://www.npmjs.com/package/sand-background">npm</a>
</p>

<p align="center">
  <img src="assets/demo.gif" width="800" alt="Animated sand grains drifting in wind gusts">
</p>

## Features

- **Eleven presets** with adjustable depth, colour variation, glow, waves and motion trails.
- **Dark and light themes**, plus your own: one call switches them (`sand.setTheme('light')`).
- **Four kinds of motion:** random `drift`, wind `gusts`, a swirling `storm` and interweaving streams of dust (`flow`).
- **No clumps, no gaps:** gusts and swirls move the grains like a fluid, so the sand stays evenly spread, also at the edges and corners.
- **Looks settled from the first frame:** grains have a lifetime and respawn, so there is no "warm-up" effect after page load.
- **Polite:** respects `prefers-reduced-motion`, stays below your content, lets clicks pass through, caps pixel density.
- **Every setting in one place:** the `DEFAULTS` object at the top of the file, and a visual [configurator](https://przemyslawsegrecki.github.io/sand-background/demo/) that writes the code for you.

## Install

Choose **CDN**, **npm** or **JS file** in the [configurator](demo/index.html) to generate code for your settings. The JS file tab uses the library bundled with the configurator.

### From a CDN (no build step)

```html
<script type="module">
  import { createSandBackground } from 'https://cdn.jsdelivr.net/npm/sand-background@1.1.0/src/sand-background.js';

  const sand = createSandBackground({ theme: 'dark' });
</script>
```

### From npm

Install the package in your project and use the following JavaScript in your app’s entry module. Run it in the browser once `document.body` exists.

```sh
npm install sand-background
```

```js
import { createSandBackground } from 'sand-background';

const sand = createSandBackground({ theme: 'dark' });
```

### JS file

Download [src/sand-background.js](src/sand-background.js), upload it to your server and enter the public path in the configurator (default `/js/sand-background.js`). For both file and CDN installations, paste the generated module script just before `</body>`.

The library adds the canvas at the start of `<body>` and sets the background colour on `<html>`.

> **Do not set a background on `<body>`** (or on full-screen wrappers). It would cover the canvas, which sits beneath your content (`z-index: -1`). If you prefer to set the page colour in CSS yourself, pass `setPageBackground: false` and set the background on `html`.

ES modules do not load from `file://`, so serve the page over http(s). For local testing: `npx serve` or `python -m http.server`.

## Presets

```js
import { createSandBackground } from 'sand-background';

const sand = createSandBackground({
  preset: 'horizon',
  density: 0.008,
  wind: { x: 0.1 },
});
```

| Preset | Appearance |
|---|---|
| `sirocco` | Golden currents on black |
| `silver` | Slow silver ribbons on black |
| `aurora` | Four swirling blue streams on black |
| `graphite` | Grey dust on white |
| `mist` | Soft pale grey dust on white |
| `ink` | Navy swirls on white |
| `horizon` | Three planes of fine golden dust with a subdued upper area |
| `gold` | Warm, softly glowing grains in broad gusts |
| `dunes` | Light sand with rolling waves |
| `embers` | Orange sparks rising in small swirls |
| `calm` | Cool, slow drift for reading |

Omit `preset` for the original background. Named presets start from the library defaults.
Explicit options override individual preset fields, including nested values.
Use `sand.update({ preset: 'calm' })` to switch presets or `sand.update({ glow: 0.4 })` to adjust the current one.
The module also exports `PRESETS` and `resolveOptions(options)` for inspecting settings without creating a canvas.

## Interweaving streams

```js
const sand = createSandBackground({
  preset: 'graphite',
  flow: { streams: 2, speed: 28 },
});
```

Use `motion: 'flow'` on any theme. Each grain follows one of several independent
curl noise fields. Adjacent streams travel in opposite directions and cross without
cancelling each other. Moving opacity bands make crossings appear denser.

| Field | Default | Range and effect |
|---|---|---|
| `flow.turbulence` | 1 | 0–3, local swirl strength |
| `flow.scale` | 300 | 80–1000 px, larger values make broader waves |
| `flow.speed` | 40 | 0–200 px/s, base travel speed of the fields. Zero leaves local eddies and wind active. |
| `flow.contrast` | 0.85 | 0–1, brightness contrast between dense and sparse areas |
| `flow.streams` | 3 | 1–6 independent currents sharing the total grain count |

## Depth and effects

| Option | Default | Description |
|---|---|---|
| `layers` | 1 | 1–8 depth planes. Nearby grains are larger and move faster. |
| `maxGrains` | 0 | Maximum total grain count across all layers. Zero disables the cap. |
| `variation` | 0 | Colour spread around the active theme's grain colour |
| `gradient` | 0 | Darken the top of the background when `setPageBackground` is enabled |
| `fadeTop` | 0 | Fraction of the screen over which grains reach their full opacity |
| `glow` | 0 | Soft halos around large bright grains |
| `waves` | 0 | Rolling bands of sand |
| `pointer` | 0 | Local gust around a moving pointer |
| `parallax` | 0 | Temporary depth-dependent movement while scrolling |
| `trails` | 0 | Short streaks behind fast grains |

Effects from `variation` through `trails` accept values from 0 (off) to 1.
Motion uses elapsed time. Values in px/frame refer to a 60 Hz frame.
Long gaps are capped at 50 ms to avoid jumps after switching tabs.

## Settings

All settings and their defaults live in one place: the `DEFAULTS` object at the top of [src/sand-background.js](src/sand-background.js). Override any of them when creating the background. Nested objects are merged, so pass only what you change:

```js
createSandBackground({
  theme: 'light',
  density: 0.005,
  motion: 'storm',
  themes: { light: { background: '#fff8ea' } },
});
```

| Setting | Default | What it does |
|---|---|---|
| `theme` | `'dark'` | initial theme |
| `themes` | `dark`, `light` | page colour (`background`), grain colour (`grain: [r, g, b]`) and an opacity multiplier (`opacity`) |
| `density` | `0.003` | grains per screen pixel |
| `size` | `small` 0.6–1.2 px, `large` 1.2–2 px, `largeChance` 0.1 | grain size |
| `shape` | `'square'` | `'square'` (fastest), `'round'` (circles) or `'auto'` (only large grains are round) |
| `roundFrom` | `2.5` | size (px) from which grains are round in `'auto'` mode |
| `opacity` | `min` 0.25, `range` 0.6 | grain opacity; lower grains are brighter |
| `bottomBias` | `1.8` | how much grains gather at the bottom (1 = evenly) |
| `flicker` | `min` 0.1, `speed` 0.5–2 | twinkle strength and pace |
| `wind` | `x` 0.03, `y` 0, `jitter` 0.05 | steady drift in px per frame |
| `motion` | `'gusts'` | `'drift'` — each grain drifts on its own, `'gusts'` — gusts push grains in groups, `'storm'` — opposing gusts with swirls, `'flow'` — interweaving ribbons |
| `gusts` | `{ strength: 0.6, size: 320, speed: 140, sway: 0.35 }` | gust speed (px/frame), length (px), travel speed (px/s) and slant; with `'gusts'` they follow `wind.x`, with `'storm'` they come from both sides |
| `swirls` | `{ count: 3, radius: 140, strength: 1, life: [4, 9] }` | swirls for `'storm'`: how many, radius (px), spin speed (px/frame), lifetime (s) |
| `life` | `[6, 16]` | grain lifetime in seconds; a grain fades out and reappears elsewhere according to `bottomBias`, so the bottom stays denser all the time |
| `maxPixelRatio` | `2` | pixel density cap |
| `zIndex` | `-1` | canvas layer |
| `container` | `document.body` | where to add the canvas |
| `setPageBackground` | `true` | whether to set the `<html>` background colour |
| `respectReducedMotion` | `true` | still background with "reduce motion" |

A custom theme works the same way:

```js
createSandBackground({
  theme: 'night',
  themes: { night: { background: '#05070f', grain: [180, 200, 255], opacity: 1 } },
});
```

## API

`createSandBackground(options)` returns:

| Member | What it does |
|---|---|
| `setTheme(name)` | switches the theme |
| `update(options)` | changes settings on the fly |
| `pause()` / `resume()` | stops and resumes the animation |
| `destroy()` | removes the background from the page |
| `options` | a copy of the current settings |
| `canvas` | the `<canvas>` element |

Follow the system light/dark mode:

```js
const query = matchMedia('(prefers-color-scheme: light)');
const sand = createSandBackground({ theme: query.matches ? 'light' : 'dark' });
query.addEventListener('change', (e) => sand.setTheme(e.matches ? 'light' : 'dark'));
```

## Configurator

[demo/index.html](demo/index.html) ([live](https://przemyslawsegrecki.github.io/sand-background/demo/)) is a demo and a configurator in one:

- animated swatches with a description of the selected base preset and a full preview (press Escape to return),
- named configurations stored in this browser's local storage,
- a live preview and controls for motion, grains, effects and rendering. Set `container` in JavaScript because it takes a DOM element,
- separate colours for the dark and light theme,
- ready-to-paste code containing the selected preset and your overrides. Original omits `preset` and exports only changes to the defaults,
- import from generated code, a `createSandBackground({ ... })` call or a settings object (including JSON). The configurator parses the text without executing it. Missing settings come from the specified preset or the library defaults. Unknown settings trigger warnings. Invalid presets or effect settings can prevent import,
- installation tabs that switch between a CDN script, an npm module and a self-hosted JS file,
- English and Polish (`?lang=pl`).

To add a new setting to the configurator, add one entry to the `GROUPS` array and a label to `I18N` in `demo/index.html`.

[demo/example.html](demo/example.html) ([live](https://przemyslawsegrecki.github.io/sand-background/demo/example.html)) is a plain page with the background added in a few lines: it follows the system theme and has a toggle button.

## Browser support

Any modern browser with ES modules and canvas 2D (Chrome, Edge, Firefox, Safari).

## License

[MIT](LICENSE) © Przemysław Segrecki
