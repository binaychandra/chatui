/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                "text-primary": "var(--text-primary)",
                "text-secondary": "var(--text-secondary)",
                "accent-primary": "var(--accent-primary)",
                "accent-secondary": "var(--accent-secondary)",
                "border-color": "var(--border-color)",
                "card-bg": "var(--card-bg)",
                "hover-bg": "var(--hover-bg)",
            },
        },
    },
    plugins: [],
}
