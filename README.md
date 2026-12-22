# ShadowDock

A lightweight, high-contrast desktop dock, Live Island, and widget shell for Windows built with **Tauri v2**, **Rust**, **React**, and **TypeScript**.

## Automated Windows EXE Releases

Pushing to `main` (or pushing a `v*` tag) triggers **GitHub Actions** to:
1. Build the Windows `.exe` (NSIS installer).
2. Create/update the release tag automatically (from `package.json`).
3. Publish the `.exe` directly under **GitHub Releases**.
