# Tap-In USA — Reusable Framework Guide

This document exists so a fresh Claude session (or developer) can lift the reusable
parts of this app into a new project without reading the whole codebase first.
Source of truth: `/Users/joeray/AI Main/Tap-In USA/` (also at
https://github.com/joe-ray-sites/tap-in-map-game).

## What this app is

A zero-backend, mobile-first web game: static HTML/JS served from GitHub Pages,
designed for iOS Safari, installable via Add to Home Screen. Three.js renders a
3D satellite globe; GSAP drives all animation. Everything — daily content,
scores, stats — is computed client-side or stored in localStorage. There is no
build step: edit files, push, done.

## File map

| File | What it is |
|---|---|
| `index.html` | All markup + CSS (one file). UI: header, prompt banner, bottom sheets, peek bars, modals/overlays, toast. |
| `game.js` | One IIFE containing everything: globe engine, input, tile streaming, game flow, scheduler, storage, handicap, share. Sections are labeled with `── banner comments ──`. |
| `locations.js` | Content pool: `LOCATION_TIERS`, 5 arrays × 72 entries of `{name, label, lat, lon, story}`. |
| `.claude/launch.json` | Dev server config (`python3 -m http.server`) for Claude's browser preview. |
| icons | `icon-512.png`, `apple-touch-icon.png`, `favicon-*.png`, master `new icon.png`. |

## Reusable subsystems (in game.js, by banner comment)

**1. 3D globe engine** — the crown jewel; fully generic.
- Scene setup: sphere + fresnel atmosphere shader + starfield + lighting.
- Coordinate math (critical, easy to get wrong): `latLonToVec`/`vecToLatLon`
  match three.js SphereGeometry UV mapping (`x = r·cosφ·cosλ, y = r·sinφ,
  z = −r·cosφ·sinλ`); `rotationFor(lat,lon)` centers a point on camera
  (`rotation.set(latRad, −π/2 − lonRad, 0)`, order 'XYZ').
- Touch input: one-finger drag with inertia, pinch zoom (softened:
  `camTarget *= pow(spreadRatio, 0.45)`), tap-vs-drag detection, wheel zoom.
  Note the `try/catch` around `setPointerCapture` — required for synthetic events.
- Tap → raycast → `worldToLocal` → lat/lon.
- `flyTo(lat, lon, camZ, dur)` — GSAP camera/rotation animation with
  shortest-path angle normalization.

**2. Satellite tile streaming** — generic slippy-tiles-on-a-sphere.
- Esri World Imagery XYZ tiles draped as curved mesh patches; zoom-adaptive LOD
  (z5–z10), 160-tile LRU cache with GPU disposal, per-zoom radius offsets to
  prevent z-fighting, fade-in, batch caps. Requires the attribution badge
  (`#tile-attrib`). Base 4K Blue Marble texture is the fallback/wide view.
- Camera limits: `CAM_MIN 1.076` (~300 mi up) … `CAM_MAX 3.4`.

**3. Marker system** — golf-themed but trivially reskinnable.
- `makeBallMarker`/`makeFlagMarker` (three.js primitive groups),
  `orientOnSphere` (quaternion from surface normal), zoom-adaptive
  `markerScale()` (never scale line objects — their vertices are absolute),
  great-circle arc lines (slerp + lift, dashed, drawRange animation),
  `disposeObj` for GPU cleanup.

**4. Daily content scheduler** — generic "same puzzle for everyone, no repeats."
- Pure function of the local calendar date (`puzzleNumber()` uses date
  components, DST-proof). Deterministic PRNG: `mulberry32` + `hashStr` +
  `seededOrder` (seeded Fisher-Yates).
- Rotation design: each tier splits into fixed 6-item blocks; blocks own fixed
  windows within a `poolSize`-day cycle, reshuffled per cycle
  (`frontPinIndex`). Guarantees: every item exactly once per cycle; repeat gap
  ≥ poolSize − blockSize + 1 days (currently 72/6 → 67 days). Grows
  automatically with pool size.
- `buildBack13` (no-repeat supplemental picks), `buildPractice18`
  (constant-seed fixed course). Debug hook: `__tapinSchedule(days)` in console.

**5. Bottom-sheet UI kit** (index.html CSS + game.js) — generic mobile pattern.
- Slide-up result sheets, drag-grip dismiss (`enableSheetDrag`), tap-the-map to
  minimize, compact "peek" bars with primary action, `gsap.killTweensOf` to
  cancel in-flight presentations. Overlay/modal system, toast, iOS safe-area
  insets, `touch-action` handling, no-zoom viewport.

**6. Storage & progression** — patterns, partly game-specific.
- Versioned localStorage keys (`-v2` suffix on schema change), daily-result
  lock + restore-on-reload, streaks, golf handicap math (best half of last 10
  differentials × 0.9). League system exists but is dormant (entry points
  removed; token-in-URL score sync via `#L=` hash, currently commented out).

**7. Deploy pipeline**
- GitHub Pages from `main` branch root, repo `joe-ray-sites/tap-in-map-game`.
- Script tags carry `?v=YYYYMMDD` — bump on every push or iOS serves stale JS.
- Deploy = commit + push; Pages rebuilds in ~1 min. Check:
  `gh api repos/<owner>/<repo>/pages/builds/latest --jq .status`.

## Game-specific (leave behind unless wanted)

Golf scoring bands/stakes, jokes/ratings/swing-call copy, the 360-location US
pool, handicap rules, clubhouse theming (though the felt-green/cream/gold CSS
token set in `:root` is a nice starting palette).

## Gotchas learned the hard way

- iOS/browser caching is aggressive: version-query every script tag.
- Hidden browser tabs freeze rAF → GSAP stalls; never depend on timers firing
  in background tabs.
- Marker auto-scaling must skip `THREE.Line` objects.
- Dispose geometries/materials/textures on removal or long sessions leak GPU.
- Share text: scheme-less URLs (`domain/path`) stay inline in iMessage;
  `https://` URLs become big link-preview cards.
- Apple touch icons need opaque backgrounds; keep favicons stable across
  deploys.
- Esri tiles are free with the attribution line; register an API key if an app
  gets big.

## How to start a new app from this framework

1. Create a sibling folder (e.g. `/Users/joeray/AI Main/<New App>/`) and open a
   fresh Claude Code session with that folder as the working directory.
2. Have Claude read this file plus `game.js`, `index.html`, and
   `.claude/launch.json` from this project (read-only — don't modify Tap-In USA).
3. Copy over the subsystems the new app needs, strip the golf/game-specific
   layers, and keep: no build step, no backend, localStorage persistence,
   date-seeded determinism, versioned script tags, GitHub Pages deploy.
