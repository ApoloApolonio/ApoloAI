# ApoloAI

An independent AI-powered desktop IDE for Windows 10/11, built as a fork of [OpenCode](https://github.com/anomalyco/opencode).

ApoloAI keeps the upstream agent runtime, model/provider integrations, and MCP foundation while adding a distinct product identity and carefully separated product features.

> **Project relationship:** ApoloAI is not built by, affiliated with, or endorsed by the OpenCode team. It is an independent project based on the OpenCode open-source codebase. OpenCode's original license and notices are retained in this repository.

## Current status

**Stage 0 — foundation and identity**

- [x] Fork/bootstrap workflow documented.
- [x] ApoloAI — Monochrome Cosmic theme plugin added under `packages/desktop/plugins/apoloai-brand/`.
- [x] Product architecture and upstream maintenance strategy documented.
- [ ] Native app name, icon, executable and installer branding.
- [ ] ApoloAI-specific model management experience.
- [ ] ApoloAI-specific agent presets and workflows.
- [ ] Packaging, signing, update feed and release pipeline.

## Development

The desktop app lives in `packages/desktop` and uses the Rune native runtime. Create a GitHub fork first, then run the starter bootstrap script and connect your fork as `origin`; the bootstrap guide is in the top-level Starter README. From the repository root, install dependencies:

```powershell
bun install
```

Start the backend in one PowerShell 7 terminal:

```powershell
bun dev serve --port 4096
```

In a second PowerShell 7 terminal, launch the desktop:

```powershell
.\scripts\dev-apoloai.ps1
```

For upstream desktop guardrails:

```powershell
cd packages\desktop
pwsh scripts/guardrails.ps1
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/UPSTREAM.md`](docs/UPSTREAM.md), and [`BRAND_GUIDE.md`](BRAND_GUIDE.md).

## Upstream

- Source project: https://github.com/anomalyco/opencode
- Upstream remote name: `upstream`
- Upstream development branch: `dev`
- ApoloAI working branch: `apoloai/main`

The original OpenCode `LICENSE` file must remain in the repository. Do not remove third-party notices.
