# Run this Remotion project from an Android phone

Remotion does not run natively as an Android app. Use GitHub Codespaces in Chrome to get a cloud Linux/Node.js environment.

## 1. Put the project on GitHub
1. Sign in to https://github.com in Chrome.
2. Create a new repository named `bca-open-source-remotion` (Public or Private is your choice).
3. On the new repository page, choose **Add file → Upload files**.
4. Extract this ZIP on your phone first, then upload the *contents* of the `my-video` folder (including `.devcontainer`, `src`, `package.json`, and config files). If Android's file picker hides `.devcontainer`, use GitHub's web editor to create `.devcontainer/devcontainer.json` using the file included in this project.
5. Commit the files to the repository's `main` branch.

## 2. Open a cloud workspace
1. In the repository, tap the green **Code** button → **Codespaces** → **Create codespace on main**.
2. Wait for the cloud VS Code editor to finish building. The devcontainer installs npm dependencies and Remotion skills.
3. Open **Terminal → New Terminal** and run:

```bash
npm run dev -- --host 0.0.0.0
```

4. When Codespaces reports port 3000, open the forwarded URL. Remotion Studio should show `OpenSourceToolsIntro`.

## 3. Render the MP4
In the Codespaces terminal run:

```bash
npx remotion render src/index.ts OpenSourceToolsIntro out/first-video.mp4
```

When it finishes, find `out/first-video.mp4` in the Explorer, use the file menu to download it to your phone.

## Video details
- Topic: BCA — Introduction to Open Source Tools
- Duration: 10 seconds
- Vertical format: 1080 × 1920 (9:16)
- Frame rate: 30 FPS
- Composition ID: `OpenSourceToolsIntro`

Note: GitHub Codespaces usage is subject to GitHub account eligibility and monthly usage quotas. Rendering may take a few minutes. Keep the Codespace running while previewing/rendering.
