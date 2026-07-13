# Motion Graphics Starter (Remotion)

A minimal [Remotion](https://www.remotion.dev/) + TypeScript starter for designing
motion graphics as React components and exporting them into any video editor. The
four starter compositions are intentionally plain — they exist to show the
patterns (enter/exit timing, transparency, schemas) so you can design your own look
on top of them.

## Quick start

```bash
npm install
npm run studio
```

`npm run studio` opens the Remotion Studio, a live-reloading visual editor where you
can scrub the timeline, tweak props in a form (generated from each composition's zod
schema), and preview transparent overlays on a checkerboard background.

## Project structure

```
src/
  index.ts                 entry point, calls registerRoot()
  Root.tsx                 registers every composition (id, size, fps, schema, defaultProps)
  config.ts                shared canvas settings (resolution, fps, default duration)
  animations.ts             shared enter/exit timing helper
  fonts.ts                  shared Google Font (Inter) loaded once
  compositions/
    TitleCard.tsx
    LowerThird.tsx
    KineticText.tsx
    TransparentOverlay.tsx
public/                    static assets (fonts, images, audio) referenced via staticFile()
out/                        rendered output (gitignored)
```

## Canvas settings (resolution / fps)

Everything reads from `src/config.ts`:

```ts
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
```

To switch the whole project to 4K/60fps, change these three values — every
composition in `Root.tsx` picks them up automatically. Override `width`, `height`,
`fps`, or `durationInFrames` on an individual `<Composition>` in `Root.tsx` if one
graphic needs to differ from the shared defaults.

## Adding a new graphic

1. Create `src/compositions/YourGraphic.tsx`. Export the component and a zod schema
   for its props, e.g.:

   ```tsx
   export const yourGraphicSchema = z.object({
     headline: z.string(),
     color: zColor(),
   });

   export const YourGraphic: React.FC<z.infer<typeof yourGraphicSchema>> = ({headline, color}) => {
     /* ... */
   };
   ```

2. Register it in `src/Root.tsx`:

   ```tsx
   <Composition
     id="YourGraphic"
     component={YourGraphic}
     durationInFrames={DEFAULT_DURATION_IN_FRAMES}
     fps={VIDEO_FPS}
     width={VIDEO_WIDTH}
     height={VIDEO_HEIGHT}
     schema={yourGraphicSchema}
     defaultProps={{headline: 'Hello', color: '#ffffff'}}
   />
   ```

3. Run `npm run studio` — it appears in the sidebar immediately, and you can edit
   `defaultProps` live from the Studio's props panel.

## Starter compositions

- **TitleCard** — centered headline + subtitle, fades/scales in and out.
- **LowerThird** — name + role bar that slides in from the left and back out.
- **KineticText** — a list of words that stagger in one by one, then fade out together.
- **TransparentOverlay** — a badge on a genuinely transparent background (no
  full-frame background color anywhere in the component), for compositing over
  other footage.

A few more flashy, effect-driven templates on top of the minimal set above:

- **ParticleBurstTitle** — title text with particles bursting outward on entrance.
  Uses `random()` from `remotion` (not `Math.random()`) so the burst is identical
  on every render — required for deterministic video output.
- **GradientWave** — a continuously drifting multi-color gradient background
  (three radial gradients animated on independent sine/cosine paths) behind a
  glowing title.
- **GlitchText** — chromatic-aberration (RGB-split) glitch effect that's chaotic
  on entrance and settles into a clean, readable hold.

Every composition uses `useCurrentFrame` + `spring`/`interpolate` for its entrance
and a matching exit before `durationInFrames` ends, so nothing pops in or cuts out
mid-animation. `src/animations.ts` has a shared `useEnterExitProgress()` helper for
the common fade-in/fade-out case; `LowerThird` and `KineticText` build their own
enter/exit curves directly to get a different feel (slide, stagger).

## Rendering / exporting

Standard MP4 (no transparency):

```bash
npx remotion render TitleCard out/TitleCard.mp4 --codec=h264 --crf=18
```

Transparent overlay, alpha-preserving ProRes 4444 (for After Effects, Premiere,
DaVinci Resolve, Final Cut):

```bash
npx remotion render TransparentOverlay out/TransparentOverlay.mov \
  --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png
```

PNG sequence (one file per frame, alpha preserved, for editors that prefer
importing frames directly):

```bash
npx remotion render TransparentOverlay out/TransparentOverlay --sequence --image-format=png
```

This writes `out/TransparentOverlay/element-000.png`, `element-001.png`, etc. (Note:
the `--sequence` flag is what tells Remotion to output frames instead of a video —
passing a `%04d`-style filename directly is not supported by this Remotion CLI
version.)

Swap `TitleCard` / `TransparentOverlay` for any composition `id` from `Root.tsx`.

## Tips

- **Title-safe area**: keep text within roughly the center 80-90% of the frame —
  `TitleCard` and `KineticText` already constrain text with `maxWidth`, but check
  your own edits against the edges, especially if the footage will be cropped or
  viewed on different aspect ratios.
- **Always animate a full enter and exit**: pick an exit window near the end of
  `durationInFrames` (see `useEnterExitProgress` in `src/animations.ts`) so a
  graphic never just disappears or cuts when the composition ends.
- **Trim leading silence on sound effects**: if a `.wav`/`.mp3` file has silence at
  the start, the sound will feel late relative to the animation. Trim it in an
  audio editor before dropping it in `public/audio/`, or start its `<Sequence>` a
  few frames early to compensate.
- **Transparency**: only compositions meant to be transparent (like
  `TransparentOverlay`) should avoid setting a full-frame background color/image —
  any opaque `AbsoluteFill` background will bake into the alpha-channel render.

## Google Fonts

`src/fonts.ts` loads Inter once via `@remotion/google-fonts` and every composition
imports its `fontFamily`:

```ts
import {loadFont} from '@remotion/google-fonts/Inter';
export const {fontFamily} = loadFont();
```

Swap `Inter` for any font listed at [fonts.google.com](https://fonts.google.com/) by
changing the import path, e.g. `@remotion/google-fonts/Poppins`.

## Adding a sound effect

Drop an audio file in `public/audio/` (e.g. `public/audio/whoosh.mp3`), then play it
inside a `<Sequence>` so you control exactly when it starts relative to the
animation:

```tsx
import {Audio, Sequence, staticFile} from 'remotion';

<Sequence from={0} durationInFrames={45}>
  <Audio src={staticFile('audio/whoosh.mp3')} />
</Sequence>
```

`TitleCard` already has this wired up behind an optional `sfxSrc` prop — set it to a
path under `public/` (e.g. `"audio/whoosh.mp3"`) in `Root.tsx`'s `defaultProps` or
live in the Studio, and leave it as `""` for silence.
