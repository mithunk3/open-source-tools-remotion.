# My First Remotion Video — Open Source Tools

A 10-second, vertical 9:16 animated title card for a BCA open-source-tools video series.

## Requirements
- Node.js (LTS recommended)
- npm
- Git (optional for version control)

## Install dependencies
From this folder, run:

```bash
npm install
```

## Start Remotion Studio

```bash
npm run dev
```

Open the local URL printed in the terminal to preview and edit the composition.

## Render the MP4

```bash
npm run render
```

The output is `out/first-video.mp4`.

## Composition details
- Composition ID: `OpenSourceToolsIntro`
- Duration: 300 frames (10 seconds)
- Frame rate: 30 fps
- Resolution: 1080 × 1920 (vertical / 9:16)

## Remotion agent skills
The official Remotion getting-started guide uses `create-video` to install the starter template and Remotion skills. This project was assembled from the standard Remotion APIs because package-registry access was unavailable in the preparation environment. After `npm install` succeeds on your computer, run:

```bash
npx remotion skills add
```

Then verify the `remotion-create`, `remotion-studio`, and `remotion-render` skills are present under `.agents/skills/` (or the location reported by the command).
