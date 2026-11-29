# CLOUD OFF demo video

A 24-second demo film for CLOUD OFF, built with
[Remotion](https://www.remotion.dev/).

The rendered film lives at `../assets/video/cloud-off-demo.mp4` (2.7 MB).
The composition is `CloudOffDemo`, defined in `src/CloudOffFilm.tsx`.

## Preview

```bash
npm install
npm run dev
```

## Render

Demo (24 seconds):

```bash
npx remotion render CloudOffDemo ../assets/video/cloud-off-demo.mp4
```

Explainer (39 seconds — the demo plus safety, guided-iPhone and privacy scenes):

```bash
npx remotion render CloudOffExplainer ../assets/video/cloud-off-explainer.mp4
```

Both compositions live in `src/CloudOffFilm.tsx` and are registered in `src/Root.tsx`. The explainer has no soundtrack — the demo's track is about 24 seconds long, so add a longer one before using music with it.

## Check

```bash
npm run lint
```

## Notes

- The film uses real app screenshots and the app's own copy. Do not swap in
  AI-generated app UI.
- After changing the film, re-render and check the output plays before
  committing — the checked-in mp4 is what the README and store materials
  link to.
