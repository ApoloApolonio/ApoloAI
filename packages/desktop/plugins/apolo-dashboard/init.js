const plugin = require("@opencode/plugin");
const ui = require("@opencode/ui");

const DAY = 24 * 60 * 60 * 1000;
const PERIODS = [
    { id: "7d", label: "7d", days: 7 },
    { id: "14d", label: "14d", days: 14 },
    { id: "30d", label: "30d", days: 30 },
    { id: "all", label: "Tudo", days: 0 },
];

function number(value) {
    return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 }).format(Math.max(0, Number(value) || 0));
}

function compact(value) {
    return new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 }).format(Math.max(0, Number(value) || 0));
}

function totalTokens(tokens) {
    if (!tokens) return 0;
    return (
        (Number(tokens.input) || 0) +
        (Number(tokens.output) || 0) +
        (Number(tokens.reasoning) || 0) +
        (Number(tokens.cache && tokens.cache.read) || 0) +
        (Number(tokens.cache && tokens.cache.write) || 0)
    );
}

function dayLabel(value) {
    if (typeof value !== "string") return "";
    const date = new Date(value.length === 10 ? value + "T00:00:00Z" : value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" }).format(date);
}

function metric(label, value, detail, icon) {
    return ui.frame(
        {
            w: "full",
            grow: 1,
            minW: 145,
            pad: 14,
            gap: 8,
            radius: 9,
            fill: "surface-1",
            border: "border-base",
            borderWidth: 0.5,
        },
        [
            ui.row({ w: "full", align: "center", justify: "between" }, [
                ui.text(label, { size: 12, color: "text-muted", weight: "medium" }),
                ui.icon(icon, { size: 16, color: "text-faint" }),
            ]),
            ui.text(value, { size: 25, weight: "semibold", color: "text-chrome", tabular: true, noWrap: true }),
            ui.text(detail, { size: 11, color: "text-faint", wrap: true }),
        ]
    );
}

function panel(title, subtitle, children) {
    return ui.frame(
        {
            w: "full",
            grow: 1,
            minW: 230,
            pad: 14,
            gap: 12,
            radius: 9,
            fill: "surface-1",
            border: "border-base",
            borderWidth: 0.5,
        },
        [
            ui.col({ w: "full", gap: 3 }, [
                ui.text(title, { size: 13, weight: "semibold", color: "text-chrome" }),
                ui.text(subtitle, { size: 11, color: "text-faint" }),
            ]),
            ...children,
        ]
    );
}

function activityChart(data) {
    const days = Array.isArray(data && data.activity) ? data.activity.slice(-14) : [];
    if (days.length === 0) {
        return [ui.text("Ainda não há atividade registrada neste período.", { size: 12, color: "text-muted" })];
    }

    const max = Math.max(1, ...days.map((item) => Number(item.steps) || 0));
    const bars = days.map((item, index) => {
        const count = Math.max(0, Number(item.steps) || 0);
        const height = count > 0 ? Math.max(5, Math.round((count / max) * 72)) : 2;
        return ui.col(
            { key: "activity-" + index, grow: 1, minW: 0, h: 100, align: "center", justify: "end", gap: 5 },
            [
                ui.frame({
                    w: "full",
                    h: height,
                    radius: 3,
                    fill: count > 0 ? "surface-inverse" : "surface-3",
                    help: dayLabel(item.date) + ": " + number(count) + " execuções",
                }),
                ui.text(dayLabel(item.date).slice(0, 5), { size: 9, color: "text-faint", tabular: true, noWrap: true }),
            ]
        );
    });

    return [ui.row({ w: "full", h: 100, align: "end", gap: 5 }, bars)];
}

function modelRanking(data) {
    const models = Array.isArray(data && data.models) ? data.models.slice() : [];
    const ranked = models
        .map((item) => ({
            name: item.model ? String(item.model.providerID || "") + "/" + String(item.model.id || "modelo") : "Modelo",
            tokens: totalTokens(item.tokens),
        }))
        .sort((a, b) => b.tokens - a.tokens)
        .slice(0, 5);

    if (ranked.length === 0) {
        return [ui.text("Envie mensagens no Workspace para acompanhar o consumo por modelo.", { size: 12, color: "text-muted", wrap: true })];
    }

    const max = Math.max(1, ...ranked.map((item) => item.tokens));
    return ranked.map((item, index) => {
        const pct = Math.max(2, Math.round((item.tokens / max) * 100));
        return ui.col({ key: "model-" + index, w: "full", gap: 5 }, [
            ui.row({ w: "full", align: "center", justify: "between", gap: 8 }, [
                ui.text(item.name, { size: 11, color: "text-chrome", truncate: true, shrink: true, minW: 0 }),
                ui.text(compact(item.tokens), { size: 11, color: "text-muted", tabular: true, noWrap: true }),
            ]),
            ui.frame({ w: "full", h: 6, radius: 3, fill: "surface-3", clip: true }, [
                ui.frame({ w: pct + "%", h: "full", radius: 3, fill: "surface-inverse" }),
            ]),
        ]);
    });
}

function dashboard(view, props, state, changed, Server) {
    const period = PERIODS.find((item) => item.id === state.period) || PERIODS[1];
    const params = ["to=" + state.to, "tools=summary"];
    if (period.days > 0) {
        params.unshift("from=" + (state.to - period.days * DAY));
    }
    const path = "/api/experimental/session/stats?" + params.join("&");
    const options = props.server ? { server: props.server } : undefined;
    const resource = Server.Resource(path, changed.Version(), options);
    const data = resource.status === "ready" && resource.json && resource.json.data
        ? resource.json.data
        : null;

    return view.Memo(
        "apolo-dashboard-home",
        state.period + ":" + state.to + ":" + changed.Version() + ":" + resource.generation + ":" + resource.status,
        () => {
            const loading = resource.status === "loading";
            const failed = resource.status === "error";
            const tokens = data ? totalTokens(data.tokens) : null;
            const cost = data && Number.isFinite(Number(data.cost)) ? Number(data.cost) : 0;
            const tools = data && data.tools && data.tools.totals ? data.tools.totals : null;
            const successRate = tools && tools.calls > 0
                ? Math.round((tools.succeeded / tools.calls) * 100)
                : null;
            const costLabel = "US$ " + cost.toFixed(2);

            const periodButtons = PERIODS.map((item) =>
                ui.button({
                    key: "period-" + item.id,
                    text: item.label,
                    size: "small",
                    variant: state.period === item.id ? "contrast" : "ghost",
                    onPress: () => {
                        state.period = item.id;
                        state.to = Date.now();
                        changed.Fire();
                    },
                })
            );

            const header = ui.row({ w: "full", align: "center", wrap: true, gap: 10 }, [
                ui.col({ grow: 1, minW: 150, gap: 4 }, [
                    ui.row({ align: "center", gap: 8 }, [
                        ui.text("Dashboard", { size: 22, weight: "semibold", color: "text-chrome" }),
                        ui.frame({ px: 7, py: 3, radius: 4, fill: "surface-2" }, [
                            ui.text("LOCAL", { size: 9, weight: "semibold", color: "text-muted", tracking: 0.5 }),
                        ]),
                    ]),
                    ui.text("Perfil e atividade neste dispositivo", { size: 11, color: "text-muted" }),
                ]),
                ui.row({ align: "center", wrap: true, gap: 4 }, periodButtons),
                ui.button({
                    text: "Sincronizar",
                    icon: "refresh-cw",
                    size: "small",
                    variant: "outline",
                    onPress: () => {
                        state.to = Date.now();
                        changed.Fire();
                    },
                }),
            ]);

            const profile = ui.frame(
                {
                    w: "full",
                    pad: 16,
                    gap: 10,
                    radius: 10,
                    fill: "surface-2",
                    border: "border-base",
                    borderWidth: 0.5,
                    gradient: ["surface-2", "surface-1"],
                    angle: 0,
                },
                [
                    ui.row({ w: "full", align: "center", gap: 12, wrap: true }, [
                        ui.frame({ w: 42, h: 42, radius: 10, fill: "surface-3", center: true }, [
                            ui.icon("infinity", { size: 23, color: "text-chrome" }),
                        ]),
                        ui.col({ grow: 1, minW: 150, gap: 3 }, [
                            ui.text("Bem-vindo ao ApoloAI", { size: 16, weight: "semibold", color: "text-chrome" }),
                            ui.text("Seu ambiente de desenvolvimento", { size: 11, color: "text-muted" }),
                        ]),
                        ui.col({ align: "end", gap: 3 }, [
                            ui.text("Custo no período", { size: 10, color: "text-faint" }),
                            ui.text(loading ? "..." : costLabel, { size: 16, weight: "semibold", color: "text-chrome", tabular: true }),
                        ]),
                    ]),
                    ui.row({ w: "full", align: "center", gap: 6 }, [
                        ui.icon("calendar-days", { size: 12, color: "text-faint" }),
                        ui.text(data ? number(data.activeDays) + " dias ativos no período" : "Acompanhe seu uso e atividade", { size: 10, color: "text-faint" }),
                    ]),
                ]
            );

            const metrics = ui.row({ w: "full", wrap: true, gap: 8 }, [
                metric("Tokens", loading ? "..." : failed ? "—" : compact(tokens || 0), data ? number(data.tokens.input) + " entrada · " + number(data.tokens.output) + " saída" : "Consumo total registrado", "zap"),
                metric("Sessões", loading ? "..." : failed ? "—" : number(data ? data.sessions : 0), data ? number(data.subagents) + " sessões auxiliares" : "Conversas registradas", "layers"),
                metric("Prompts", loading ? "..." : failed ? "—" : number(data ? data.prompts : 0), successRate == null ? "Solicitações no período" : successRate + "% de ferramentas concluídas", "message-square"),
                metric("Dias ativos", loading ? "..." : failed ? "—" : number(data ? data.activeDays : 0), data ? "Sequência atual: " + number(data.streak) + " dias" : "Frequência de uso", "calendar-check"),
            ]);

            const activity = panel(
                "Atividade diária",
                "Execuções por dia · " + period.label,
                failed
                    ? [ui.text("Não foi possível carregar as estatísticas. Tente sincronizar.", { size: 12, color: "status-danger", wrap: true })]
                    : loading
                        ? [ui.text("Carregando atividade...", { size: 12, color: "text-muted" })]
                        : activityChart(data)
            );

            const models = panel(
                "Modelos",
                "Participação no consumo de tokens",
                failed
                    ? [ui.text("Ranking indisponível neste momento.", { size: 12, color: "text-muted" })]
                    : loading
                        ? [ui.text("Carregando modelos...", { size: 12, color: "text-muted" })]
                        : modelRanking(data)
            );

            const lower = ui.row({ w: "full", wrap: true, align: "start", gap: 10 }, [activity, models]);
            const notice = failed
                ? ui.text(resource.error || "Verifique a conexão com o servidor local.", { size: 11, color: "status-danger", wrap: true })
                : ui.text("Estatísticas locais. O gráfico diário usa execuções; tokens por dia e tempo de foco ainda não são fornecidos pelo servidor.", {
                    size: 10,
                    color: "text-faint",
                    wrap: true,
                });

            return ui.col({ key: "apolo-dashboard", w: "full", gap: 12 }, [
                header,
                profile,
                metrics,
                lower,
                notice,
            ]);
        }
    );
}

module.exports = plugin.defineWindow((ctx) => {
    const Server = ctx.GetService("Server");
    const changed = ctx.CreateSignal();
    const state = { period: "14d", to: Date.now() };

    function refresh() {
        state.to = Date.now();
        changed.Fire();
    }

    Server.OnEvent("session.execution.succeeded").Connect(refresh);
    Server.OnEvent("session.usage.updated").Connect(refresh);

    ctx.AddSlot({
        id: "main",
        at: "home.main",
        order: -100,
        render(view, props) {
            return dashboard(view, props, state, changed, Server);
        },
    });

    ctx.AddCommand({
        id: "refresh",
        title: "Sincronizar dashboard",
        description: "Atualiza as estatísticas locais do ApoloAI.",
        run: refresh,
    });
});
