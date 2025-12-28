tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#135bec",
                "background-light": "#f6f6f8",
                "background-dark": "#101622",
                "card-dark": "#1E2433",
                "card-light": "#FFFFFF",
                "surface-dark": "#1a2230",
                "card-border": "#2c3b55",
                "positive": "#0bda5e",
                "negative": "#ff4d4f",
                "neutral": "#92a4c9",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
        },
    },
}