# Maintaining the OpenCode upstream

The bootstrap script creates this remote arrangement:

- `upstream` → `https://github.com/anomalyco/opencode.git`
- `apoloai/main` → the local ApoloAI working branch

When an ApoloAI GitHub fork is created, add it as `origin` and push the ApoloAI branch there.

## Update from upstream

Run from the repository root:

```powershell
git fetch upstream --prune
git switch apoloai/main
git merge upstream/dev
```

Resolve conflicts deliberately, especially in the native desktop workspace, plugin contract, release workflows, and installer. Do not blindly overwrite ApoloAI files with upstream versions.

## Before accepting an upstream update

1. Read upstream release notes and `packages/desktop/AGENTS.md`.
2. Check changes to `packages/desktop/crates/opencode-plugin-spec/contract.json` and the plugin API docs.
3. Rebuild the desktop app and select the ApoloAI theme.
4. Run `pwsh scripts/guardrails.ps1` from `packages/desktop`.
5. Record the upstream merge commit in the project changelog.

The desktop workspace documents application-level verification through a running app and guardrails rather than a conventional automated test suite. Follow the current upstream policy instead of introducing an incompatible test setup.
