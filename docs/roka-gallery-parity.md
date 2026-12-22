# Roll gallery parity (Carpet Design)

Reference: `aalmkhlafi77-sudo/ROKA-Carpet-Design-Studio` at `c1ab494ad60101a9641ceb3ab9ace147cbb4eeb5`.
Existing gallery baseline: `cb9f7905552f808947caf625ea9f747dc05f47af`.

- `RollGalleryCanvas3D.tsx`: showroom, physical cylinder and floor geometry, templates, camera presets, lighting, decorative rolls and floor modes adapted for Three.js without React.
- `RollGalleryPage.tsx`: gallery interaction, ordering, bulk settings, camera saving, comparison, output, export controls adapted to the existing gallery and catalog data model.
- `rollGalleryMath.ts`, `colorFidelity.ts`, `pileSimulationEngine.ts`: existing UV metrics, physical texture frequency, Kelvin color and pile math reused.
- `plainCarpetRenderer.ts`: high-pass detail and cosine seam blend adapted as an optional plain-carpet tile. Not used on patterned carpets by default.

The gallery slot's chosen design/colorway now fills its entire cylinder and flat preview. The base roll's regional layout is **not** changed. Samples taken from the gallery use the same single selected material. The selected gallery roll is the source of the floor texture; its independent floor angle is applied to the same physical repeat.

The gallery remains HTML/CSS/JS with the existing Three.js dependency. Settings are stored in the current project, not a replacement application. The 10-roll preset cycles the current collection (no new sample assets); saved gallery outputs are stored in the local project (maximum six), not the ROKA external output system. WebGL is required for all 3D modes; the previous Canvas fallback remains for basic display.

Validation: `npm run build`, `node --test tests/gallery-{surface,options}.test.js`. Chromium WebGL smoke tested using a selected opaque red synthetic tile against an unrelated border zone: only the selected zone is fetched and all four corners plus center return RGBA (214,58,33,255). The actual default and runner floor screenshots were also inspected after correcting Kelvin normalization. No new dependencies.
