/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        tableau: {
          blue:   "#4E79A7",
          orange: "#F28E2B",
          red:    "#E15759",
          teal:   "#76B7B2",
          green:  "#59A14F",
          yellow: "#EDC948",
          purple: "#B07AA1",
          pink:   "#FF9DA7",
          brown:  "#9C755F",
          grey:   "#BAB0AC"
        },
        background:    "hsl(var(--background))",
        foreground:    "hsl(var(--foreground))",
        card:          "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary:       "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary:     "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        muted:         "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        accent:        "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive:   "hsl(var(--destructive))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",
        border:        "hsl(var(--border))",
        input:         "hsl(var(--input))",
        ring:          "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
