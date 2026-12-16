<p align="center">
  <img src="assets/logo.svg" width="96" alt="sand-background logo">
</p>

<h1 align="center">sand-background</h1>

<p align="center">
  An animated background of twinkling sand grains, drawn on <code>&lt;canvas&gt;</code>.<br>
  Dark and light themes, wind gusts and swirls, zero dependencies.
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

- **Dark and light themes**, plus your own: one call switches them (`sand.setTheme('light')`).
- **Three kinds of motion:** a calm random `drift`, wind `gusts` that push grains in groups, or a `storm` where gusts collide and small swirls appear.
- **No clumps, no gaps:** gusts and swirls move the grains like a fluid, so the sand stays evenly spread, also at the edges and corners.
- **Looks settled from the first frame:** grains have a lifetime and respawn, so there is no "warm-up" effect after page load.
- **Polite:** respects `prefers-reduced-motion`, stays below your content, ignores pointer events, caps pixel density.
- **Every setting in one place:** the `DEFAULTS` object at the top of the file, and a visual [configurator](https://przemyslawsegrecki.github.io/sand-background/demo/) that writes the code for you.

## Install

### From a CDN (no build step)

```html
<script type="module">
  import { createSandBackground } from 'https://cdn.jsdelivr.net/npm/sand-background@1/src/sand-background.js';

  const sand = createSandBackground({ theme: 'dark' });
</script>
```

### From npm

```sh
npm install sand-background
```

```js
import { createSandBackground } from 'sand-background';

const sand = createSandBackground({ theme: 'dark' });
```

### Or just copy the file

Download [src/sand-background.js](src/sand-background.js), put it on your server and import it from there.

The library adds the canvas at the start of `<body>` and sets the background colour on `<html>`.

> **Do not set a background on `<body>`** (or on full-screen wrappers). It would cover the canvas, which sits beneath your content (`z-index: -1`). If you prefer to set the page colour in CSS yourself, pass `setPageBackground: false` and set the background on `html`.

ES modules do not load from `file://`, so serve the page over http(s). For local testing: `npx serve` or `python -m http.server`.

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
| `motion` | `'gusts'` | `'drift'` — each grain drifts on its own, `'gusts'` — gusts push grains in groups, `'storm'` — gusts from both sides collide and small swirls appear |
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

- sliders and fields for every setting, with a live preview,
- separate colours for the dark and light theme,
- ready-to-paste code with only the settings that differ from the defaults,
- loading your own configuration: paste earlier code, a `createSandBackground({ ... })` call or a settings object (JSON works too). The pasted code is only read, never executed; unknown settings and wrong values are skipped and listed,
- install instructions,
- English and Polish (`?lang=pl`).

To add a new setting to the configurator, add one entry to the `GROUPS` array and a label to `I18N` in `demo/index.html`.

[demo/example.html](demo/example.html) ([live](https://przemyslawsegrecki.github.io/sand-background/demo/example.html)) is a plain page with the background added in a few lines: it follows the system theme and has a toggle button.

## Browser support

Any modern browser with ES modules and canvas 2D (Chrome, Edge, Firefox, Safari).

## License

[MIT](LICENSE) © Przemysław Segrecki
