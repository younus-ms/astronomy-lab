# Code guide — Astronomy Lab

This guide explains every part of the code: what each file does, how the numbers on screen are produced,
and how to add a station. Everything is plain JavaScript with no external library, and the lab runs from
one HTML file.

## 1) Files

| File | Purpose |
|------|---------|
| `core.js` | Engine: station registry, language, routing, sliders, canvas stage, `LAB.plot`, `LAB.sky`, `LAB.sphere`, constants `LAB.K`, catalogues `LAB.PLANETS` and `LAB.STARS`, astronomy helpers |
| `styles.css` | All styling, shared with the other Instinct labs |
| `template.html` | One HTML page with three placeholders: styles, engine, stations |
| `build.mjs` | Concatenates the above into `Astronomy-Lab.html` |
| `station-NNN-*.js` | One station: metadata plus an `init` function that draws and runs it |
| `verify.mjs` | Opens all 100 stations in headless Chrome and checks canvas, metrics, takeaway, console errors |
| `shot.mjs` | Screenshot one station in one language |
| `gen-docs.mjs` | Regenerates the station table inside `SOURCES.md` from the station files |

## 2) Build

```
node build.mjs   →   Astronomy-Lab.html
```

`build.mjs` reads `station-*.js` in filename order and replaces the three placeholders in the template
with `styles.css`, `core.js` and the stations. The lab must open by double-click with no server and no
internet, so everything lives inside the final file.

## 3) The engine (core.js)

### a) Station registry
```js
LAB.define({ id, num, category, icon, title:{ar,en}, subtitle:{ar,en}, card:{ar,en}, fact:{ar,en},
             tryThis:{ar,en}, source:{label,url}, init:function(api){ ... } });
```
On-screen order comes from `num`, not from load order. `category` is one of the nine section ids in
`LAB.CATS`: `sphere`, `sky`, `solar`, `gravity`, `light`, `stars`, `galaxies`, `observing`, `time`.

### b) Language
- `LAB.lang` comes from `?lang=ar|en`, else `localStorage` (key `astro.lang`), else Arabic.
- `LAB.t(ar, en)` picks a string; `LAB.pick({ar,en})` picks from an object. Every station string is written this way.
- `LAB.n(s)` wraps a value in LRI/PDI so it keeps its order inside Arabic text.
- Canvas text is drawn with `LAB.ctext(ctx, text, x, y, {dir:'ltr'})` for numbers, so a tick reads "−1.00".

### c) The stage
```js
var st = api.stage({ ratio: 0.54, onDraw: function(){ draw(); } });
```
Scales the canvas by `devicePixelRatio`, sets the height as a share of the width, and redraws on resize.
Call your own `draw()` once at the end of `init` for the first paint.

### d) Controls and metrics
```js
api.ui.slider(api.panel, { label:{ar,en}, min, max, step, value, format:function(v){...}, oninput:function(v){ draw(); } });
api.metric({ label:{ar,en}, unit:'°' }).set('23.4');
```
`api.panel` is the controls column; `api.metric` creates a tile under the stage. `api.setTakeaway(html)`
fills the closing line. Never write a metric value by hand: compute it in `draw()`.

### e) Drawing helpers
- `LAB.plot(st, o)` — Cartesian plot with linear or log axes: `curve`, `area`, `rect`, `line`, `arrow`, `dot`, `pts`, `legend`, `text`, `label`, `frame`.
- `LAB.sky(st, o)` — all-sky view in a local tangent frame: `horizon`, `grid`, `track`, `decCircle`, `hourCircle`, `stars`, `dot`, `label`, `disc`, `line`, `text`, `clipAlt`. Centre is the zenith by default, north up, east left.
- `LAB.sphere(st, o)` — orthographic 3D view of the celestial sphere: `greatCircle`, `decCircle`, `hourCircle`, `arc`, `dot`, `label`, `stars`, `rim`, `vector`.

### f) Constants and catalogues
- `LAB.K` — G, c, h, kB, Stefan–Boltzmann, AU, parsec, light year, Julian year, Earth/Moon/Sun/Jupiter masses and radii, `H0 = 67.4`, obliquity at J2000.
- `LAB.PLANETS` — nine bodies with semi-major axis (AU), eccentricity, period (yr), radius (km), mass (kg), inclination and axial tilt.
- `LAB.STARS` — 60 bright stars: RA, Dec, magnitude, B−V, Arabic and English names.

### g) Astronomy helpers
| Function | What it computes |
|---|---|
| `LAB.eq2altaz(ra, dec, lat, lst)` | altitude and azimuth from equatorial coordinates |
| `LAB.altaz2eq(alt, az, lat, lst)` | the inverse |
| `LAB.lst(jd, lon)` | local sidereal time in degrees |
| `LAB.jd(y, m, d)` / `LAB.jdFromDate(dt)` | Julian date from a calendar date |
| `LAB.obliquity(jd)` | obliquity of the ecliptic |
| `LAB.sun(jd)` | the Sun's apparent RA, Dec and distance |
| `LAB.moonPhase(jd)` | lunar phase angle and illuminated fraction |
| `LAB.gcDist(ra1,dec1,ra2,dec2)` | great-circle separation in degrees |
| `LAB.posAngle(...)` | position angle between two sky points |
| `LAB.hms(deg)` / `LAB.dms(deg)` | format degrees as hours or degrees-minutes-seconds |
| `LAB.starColor(bv)` | a colour for a B−V index |
| `LAB.sind`, `LAB.cosd`, `LAB.tand`, `LAB.asind` | trigonometry in degrees |

## 4) Adding a station

1. Create `station-101-name.js` with `LAB.define({...})`, `num: 101`, an existing `category`, and an `init`.
2. Compute every displayed number inside `draw()` from `LAB.K`, `LAB.PLANETS`, `LAB.STARS` or a formula; put it in a metric with `.set(...)`.
3. Write Arabic comments above each block of maths, and both languages in every text field.
4. Give one reference in `source` and add the same line to `SOURCES.md` (or rerun `node gen-docs.mjs`).
5. `node build.mjs && node verify.mjs`, then look at a screenshot: `node shot.mjs 101 ar /tmp/s101.png`.
6. Inspect the screenshot for overlap, clipping and bidi problems before you call the station done.

## 5) Verification

`verify.mjs` opens every station in headless Chrome and fails on: a blank canvas, a metric with no value,
a missing takeaway, or any console error. It is a regression net, not a bug finder: the real problems
(clipped labels, a pole on the wrong side, a curve that runs backwards) only show in a screenshot you
actually look at.

## 6) Delivery

`node build.mjs` writes `Astronomy-Lab.html`; that single file plus this repository are the deliverable.
The built file is uploaded to Drive next to `README.md` and `SOURCES.md`, and the source tree is pushed
to the private repository.
