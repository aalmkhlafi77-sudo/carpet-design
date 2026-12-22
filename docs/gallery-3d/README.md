# Gallery-only Three.js correction

Base: carpet-design `4ecce79cc898e5b77eb4e220d4146164c3c45baa`.
Reference: ROKA-Carpet-Design-Studio `c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5`,
`src/components/gallery/RollGalleryCanvas3D.tsx` (blob dd81694d7076a771edcf29cf4672a36bd0912c39),
`src/engines/gallery/rollGalleryMath.ts` and `src/engines/visualization/pileSimulationEngine.ts`.
The latest reference was also inspected; the copied helper functions come from the pinned version above.

- Three.js 0.187.0, served locally by Express; no CDN, React, TypeScript or new controls.
- Actual CylinderGeometry, PerspectiveCamera and physical material with bump texture, ring caps/core, floor, walls, cornice, columns, secondary racks. Compact 2 cm physical spacing from ROKA. Preview/export share the same renderer; existing Canvas export, flat inset, selection, properties and samples remain.
- Gallery texture atlas uses existing image/design-colorway resolution. Explicit multi-zone designs preserve longitudinal bounds and layer order; width coordinates scale proportionally only when gallery height differs from reference roll width. No automatic non-primary-to-border reassignment. Gallery-linked surface samples use the same atlas painter.
- Neutral checkbox uses unlit body color; architectural materials remain lit. Existing Canvas renderer remains a compatibility fallback on WebGL failure (not visually equivalent). No additional ROKA modes, floor-cover selectors, camera controls, library/catalog functionality or project schema changes.
- Browser verification: Chromium software WebGL (SwiftShader), same exported default project supplied to before/after. 3 defaults, bright/neutral, varied heights/diameters/orientation, custom 10/13/16 rolls with procedural test textures, sample modal open, actual PNG exported 1920x1080 (893684 bytes). No page errors or console warning/error during that run. Screenshots are actual canvas outputs, not mockups. This is not pixel-for-pixel ROKA parity: ROKA also has controls and assets outside the current scope. No hardware GPU or mobile validation performed.
- Unit test: `node --test tests/gallery-surface.test.js` (9 checks), `npm run build` syntax validation.

## Evidence
- [Before – default](before_default.png) / [After – same default](after_default.png)
- [Varied height / diameter](after_varied.png)
- [13 rolls](after_13rolls.png), [16 rolls](after_16rolls.png)
- [Bright](after_bright.png), [Neutral](after_neutral.png)
- [Actual 1920×1080 export](after_export_1920x1080.png)
