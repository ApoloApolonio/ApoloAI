// ApoloAI — Monochrome Cosmic v0.2.
// Native OpenCode (Rune) palette + explicit v2 theme overrides.
// Keep the interface grayscale: hierarchy comes from luminance, not hue.

const mono = {
    neutral: "#09090A",
    ink: "#F5F5F6",
    primary: "#E5E5E7",
    success: "#BFC0C4",
    warning: "#A7A7AD",
    error: "#D0D0D3",
    info: "#B0B0B5",
    accent: "#E5E5E7",
    interactive: "#D2D2D6",
    diffAdd: "#BFC0C4",
    diffDelete: "#D0D0D3",
};

module.exports = {
    light: {
        ...mono,
        neutral: "#F1F1F2",
        ink: "#111113",
        primary: "#202023",
        success: "#525258",
        warning: "#66666D",
        error: "#3C3C42",
        info: "#5A5A61",
        accent: "#202023",
        interactive: "#3D3D43",
        diffAdd: "#525258",
        diffDelete: "#3C3C42",
    },
    dark: {
        ...mono,
        neutral: "#09090A",
    },
    darkV2Overrides: {
        // Main shell and surface ladder.
        "background-bg-base": "#030303",
        "background-bg-deep": "#070708",
        "background-bg-layer-01": "#0D0D0E",
        "background-bg-layer-02": "#17171A",
        "background-bg-layer-03": "#202024",
        "background-bg-layer-04": "#2A2A2F",
        "background-bg-contrast": "#3D3D3D",
        "background-bg-inverse": "#F5F5F6",
        "background-bg-button-neutral": "#161617",
        "background-bg-accent": "#E5E5E7",

        // Type and icon contrast.
        "text-text-base": "#F5F5F6",
        "text-text-muted": "#A1A1AA",
        "text-text-faint": "#8E8E93",
        "text-text-accent": "#E5E5E7",
        "text-text-accent-hover": "#FFFFFF",
        "text-text-inverse": "#09090B",
        "text-text-contrast": "#09090B",
        "icon-icon-base": "#E5E5E7",
        "icon-icon-muted": "#A1A1AA",
        "icon-icon-faint": "#717178",
        "icon-icon-accent": "#E5E5E7",

        // Hairline boundaries and restrained interaction states.
        "border-border-muted": "#1F1F24",
        "border-border-base": "#242429",
        "border-border-strong": "#2A2A2F",
        "border-border-focus": "#77777E",
        "overlay-simple-overlay-hover": "#FFFFFF0D",
        "overlay-simple-overlay-pressed": "#FFFFFF1A",
        "overlay-simple-overlay-scrim": "#00000099",

        // Statuses stay neutral; use labels and icons to retain meaning.
        "state-bg-success": "#171719",
        "state-fg-success": "#C6C6C9",
        "state-border-success": "#303034",
        "state-bg-warning": "#19191B",
        "state-fg-warning": "#B5B5BA",
        "state-border-warning": "#35353A",
        "state-bg-danger": "#1D1D20",
        "state-fg-danger": "#D0D0D3",
        "state-border-danger": "#414146",
        "state-bg-info": "#171719",
        "state-fg-info": "#B8B8BD",
        "state-border-info": "#303034",

        // Agent-role identity stays monochrome, differentiated by contrast only.
        "agent-plan-solid": "#B0B0B5",
        "agent-build-solid": "#F5F5F6",
        "agent-explore-solid": "#8E8E93",
        "agent-review-solid": "#D2D2D6",
        "agent-writer-solid": "#A1A1AA",
    },
};
