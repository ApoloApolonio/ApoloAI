const plugin = require("@opencode/plugin");
const palette = require("./palette.js");

module.exports = plugin.defineWindow((ctx) => {
    ctx.AddTheme({
        id: "monochrome-cosmic",
        name: "ApoloAI — Monochrome Cosmic",
        light: { palette: palette.light },
        dark: {
            palette: palette.dark,
            v2Overrides: palette.darkV2Overrides,
        },
    });
});
