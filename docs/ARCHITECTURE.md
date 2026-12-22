# ApoloAI architecture

## Product shape

ApoloAI is a **full fork** of `anomalyco/opencode`, not a separate UI wrapped around the OpenCode CLI. The upstream repository remains the source of the agent runtime and desktop foundation; ApoloAI-specific changes are layered on top.

## Upstream desktop structure

The current OpenCode desktop is OpenCode (Rune), a native Rust/Rune desktop application. Its desktop workspace lives under `packages/desktop` and is organized in four progressive tiers:

| Tier | Upstream path | ApoloAI usage |
|---|---|---|
| 1 | `packages/desktop/plugins/` | First choice for custom panels, commands, dialogs, themes and lightweight integrations. |
| 2 | `packages/desktop/features/` | Isolated Rust feature crates when plugin APIs are insufficient. |
| 3 | `packages/desktop/crates/` | Shared low-level runtime, UI, storage and platform components. Modify only when necessary. |
| 4 | `packages/desktop/apps/` | Native app, web host and installer. This is where coordinated product packaging and native branding changes eventually land. |

The desktop plugin system uses CommonJS JavaScript (Psychoscript) and `plugin.toml`. Built-in plugin folders containing `plugin.toml` are embedded by the desktop build; local debug builds can load/watch plugin source from disk.

## ApoloAI layers

### Existing upstream capabilities to retain

- Coding-agent runtime and agent/session model.
- Model/provider catalog and authentication flows.
- MCP server support and existing MCP integrations.
- Workspace, terminal, code navigation and session history.

Do not fork or rewrite these subsystems just to rename them. Add ApoloAI-specific defaults and UI around their supported interfaces first.

### ApoloAI-specific scope

1. **Branding:** theme, logo assets, product name, app metadata and installer identity.
2. **Models:** a curated model/provider experience layered on the existing catalog and provider system.
3. **Agents:** named ApoloAI agent presets, system prompts and workflow shortcuts, while retaining upstream agent execution.
4. **MCP:** curated server presets and setup UX using the supported MCP layer; secrets remain in the platform's secure storage.

## Change policy

- Prefer plugin-layer changes first.
- Use Rust feature crates for new native behavior; keep each feature isolated and follow upstream's feature-crate conventions.
- Touch shell/kernel/runtime crates only when an API or native behavior truly requires it.
- Keep product-specific settings and defaults in clearly named ApoloAI modules.
- Avoid mass search-and-replace of `opencode` in the first pass. It can break package IDs, storage migration, protocol names, build scripts, update channels and signing.

## First implemented change

`packages/desktop/plugins/apoloai-brand/` contributes the ApoloAI Dark theme. The theme is intentionally an additive plugin and does not change upstream core behavior. Select it in **Settings → Appearance** after launching the fork.
