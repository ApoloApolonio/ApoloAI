# ApoloAI Brand plugin

This plugin contributes the **ApoloAI — Monochrome Cosmic** theme to the OpenCode (Rune) desktop app.

## Install in the fork

Copy this folder into:

```text
packages/desktop/plugins/apoloai-brand/
```

Built-in plugins are embedded by the desktop build when the folder contains `plugin.toml`.

## Enable

Run the desktop app, then open **Settings → Appearance** and select **ApoloAI — Monochrome Cosmic**.

## Implementation notes

- `palette.js` is the single source of truth for the grayscale palette.
- Dark mode uses the exact background/surface/text/border approximations from the ApoloAI brand brief through native `v2Overrides`.
- Status, agent and diff tokens remain achromatic; use iconography and labels to communicate meaning.
- Star/particle artwork is intentionally not injected by this theme plugin. Add it later to dedicated hero/profile surfaces, not behind the editor or conversation.
