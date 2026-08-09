import { style } from "@vanilla-extract/css";

const pokemonPageStyle = {
    statusPage: style({
        display: "grid",
        minHeight: "100dvh",
        placeContent: "center",
        gap: 16,
        padding: 24,
        color: "#f8fafc",
        textAlign: "center",
        background: "radial-gradient(circle at center, #334155 0%, #111827 68%)"
    })
};

export default pokemonPageStyle;
