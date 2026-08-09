import { keyframes, style } from "@vanilla-extract/css";

const reveal = keyframes({
    from: {
        opacity: 0,
        transform: "translateY(14px)"
    },
    to: {
        opacity: 1,
        transform: "translateY(0)"
    }
});

const pokemonListViewStyle = {
    page: style({
        minHeight: "100dvh",
        padding: "48px 20px 72px",
        background:
            "radial-gradient(circle at 14% 12%, rgba(239, 68, 68, 0.22), transparent 28%), radial-gradient(circle at 88% 78%, rgba(59, 130, 246, 0.18), transparent 32%), #111827"
    }),
    shell: style({
        maxWidth: 1100,
        margin: "0 auto",
        overflow: "hidden",
        border: "3px solid #0b1220",
        borderRadius: 30,
        background: "#dc2626",
        boxShadow:
            "0 28px 70px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.28)"
    }),
    header: style({
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 74,
        padding: "16px 24px",
        borderBottom: "3px solid #991b1b",
        background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.14), transparent 45%)"
    }),
    backLink: style({
        color: "#fff7ed",
        fontWeight: 800,
        textDecoration: "none",
        letterSpacing: "0.04em",
        selectors: {
            "&:hover": {
                textDecoration: "underline",
                textUnderlineOffset: 5
            },
            "&:focus-visible": {
                borderRadius: 4,
                outline: "3px solid #fde047",
                outlineOffset: 4
            }
        }
    }),
    statusLight: style({
        width: 30,
        height: 30,
        border: "5px solid #e0f2fe",
        borderRadius: "50%",
        background: "#38bdf8",
        boxShadow: "0 0 0 4px #7f1d1d, 0 0 20px rgba(56, 189, 248, 0.8)"
    }),
    screen: style({
        margin: "0 20px 20px",
        padding: "clamp(28px, 5vw, 56px)",
        border: "8px solid #374151",
        borderRadius: "14px 14px 24px 24px",
        background:
            "linear-gradient(rgba(15, 23, 42, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.025) 1px, transparent 1px), #f8faf0",
        backgroundSize: "24px 24px",
        boxShadow: "inset 0 0 36px rgba(15, 23, 42, 0.12)"
    }),
    eyebrow: style({
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 12,
        color: "#b91c1c",
        fontSize: 13,
        fontWeight: 900,
        letterSpacing: "0.16em",
        textTransform: "uppercase"
    }),
    pokeball: style({
        position: "relative",
        display: "inline-block",
        width: 22,
        height: 22,
        overflow: "hidden",
        border: "2px solid #111827",
        borderRadius: "50%",
        background: "linear-gradient(#ef4444 0 44%, #111827 44% 56%, #fff 56%)",
        selectors: {
            "&::after": {
                content: "",
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 6,
                height: 6,
                border: "2px solid #111827",
                borderRadius: "50%",
                background: "#fff",
                transform: "translate(-50%, -50%)"
            }
        }
    }),
    heading: style({
        maxWidth: 720,
        color: "#111827",
        fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
        lineHeight: 0.92,
        letterSpacing: "-0.065em"
    }),
    description: style({
        maxWidth: 620,
        marginTop: 22,
        color: "#475569",
        fontSize: "clamp(1rem, 2vw, 1.15rem)",
        lineHeight: 1.75
    }),
    resultCount: style({
        width: "fit-content",
        marginTop: 28,
        padding: "6px 12px",
        borderRadius: 999,
        color: "#f8fafc",
        background: "#111827",
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: "0.08em"
    }),
    list: style({
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 14,
        marginTop: 24,
        padding: 0,
        listStyle: "none",
        "@media": {
            "screen and (max-width: 800px)": {
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))"
            },
            "screen and (max-width: 520px)": {
                gridTemplateColumns: "1fr"
            }
        }
    }),
    card: style({
        position: "relative",
        overflow: "hidden",
        border: "1px solid #cbd5e1",
        borderRadius: 16,
        background: "rgba(255, 255, 255, 0.82)",
        boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
        animation: `${reveal} 420ms ease both`,
        selectors: {
            "&:nth-child(3n + 1)": {
                borderTop: "5px solid #ef4444"
            },
            "&:nth-child(3n + 2)": {
                borderTop: "5px solid #3b82f6"
            },
            "&:nth-child(3n)": {
                borderTop: "5px solid #facc15"
            }
        }
    }),
    imageFrame: style({
        display: "grid",
        minHeight: 210,
        placeItems: "center",
        overflow: "hidden",
        padding: "14px 12px 4px",
        background:
            "radial-gradient(circle at center, rgba(255, 255, 255, 0.96) 0 34%, transparent 35%), linear-gradient(145deg, #e2e8f0, #f8fafc)"
    }),
    image: style({
        width: "100%",
        maxWidth: 210,
        height: "auto",
        objectFit: "contain",
        filter: "drop-shadow(0 16px 12px rgba(15, 23, 42, 0.2))"
    }),
    cardBody: style({
        display: "grid",
        gap: 5,
        padding: "14px 18px 18px",
        borderTop: "1px solid #e2e8f0"
    }),
    number: style({
        color: "#94a3b8",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontSize: 13,
        fontWeight: 800
    }),
    name: style({
        color: "#0f172a",
        fontSize: "clamp(1.2rem, 2.4vw, 1.65rem)",
        fontWeight: 900,
        letterSpacing: "-0.035em"
    }),
    apiName: style({
        color: "#64748b",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontSize: 11,
        letterSpacing: "0.06em"
    })
};

export default pokemonListViewStyle;
