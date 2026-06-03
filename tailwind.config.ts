import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: "hsl(var(--primary))",
                accent: "hsl(var(--accent))",
                dhira: {
                    royal: "hsl(221, 83%, 53%)", // Royal Azure
                    gold: "hsl(35, 90%, 60%)",    // Champagne Gold
                    "gold-light": "hsl(35, 90%, 75%)",
                    "gold-deep": "hsl(35, 90%, 45%)",
                    text: "#242e42",
                    "text-light": "#52607a",
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
                heading: ['var(--font-outfit)'],
                mono: ['var(--font-mono)'],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "radial-glow": "radial-gradient(circle at center, var(--tw-gradient-stops))",
                "mesh-gradient": "url('https://grainy-gradients.vercel.app/noise.svg')",
            },
            animation: {
                aurora: "aurora 20s ease-in-out infinite",
                "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }
        },
    },
    plugins: [
        function ({ matchUtilities, theme }: any) {
            matchUtilities(
                {
                    "bg-grid": (value: any) => ({
                        backgroundImage: `url("${svgToDataUri(
                            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`
                        )}")`,
                    }),
                    "bg-grid-small": (value: any) => ({
                        backgroundImage: `url("${svgToDataUri(
                            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="8" height="8" fill="none" stroke="${value}"><path d="M0 .5H7.5V8"/></svg>`
                        )}")`,
                    }),
                    "bg-grid-large": (value: any) => ({
                        backgroundImage: `url("${svgToDataUri(
                            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="${value}"><path d="M0 .5H39.5V40"/></svg>`
                        )}")`,
                    }),
                },
                { values: flattenColorPalette(theme("backgroundColor")), type: "color" }
            );
        },
    ],
};

// Helper function to encode SVG to Data URI (inlined to avoid dependencies)
function svgToDataUri(svgString: string): string {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
}

// Helper to flatten color palette (mimicking tailwindcss/lib/util/flattenColorPalette)
function flattenColorPalette(colors: any): any {
    const result: any = {};
    const recurse = (obj: any, current: string) => {
        for (const key in obj) {
            const value = obj[key];
            const newKey = current ? `${current}-${key}` : key;
            if (typeof value === 'object') {
                recurse(value, newKey);
            } else {
                result[newKey] = value;
            }
        }
    };
    recurse(colors, '');
    return result;
}

export default config;
