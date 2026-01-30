import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        /* Simplified Typography - 4 sizes only */
        'large': ['1.5rem', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '0' }], /* 24px */
        'medium': ['1rem', { lineHeight: '1.5', fontWeight: '400', letterSpacing: '0' }], /* 16px */
        'small': ['0.875rem', { lineHeight: '1.5', fontWeight: '400', letterSpacing: '0' }], /* 14px */
        'tiny': ['0.75rem', { lineHeight: '1.5', fontWeight: '400', letterSpacing: '0' }], /* 12px */
        /* Legacy sizes for compatibility */
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.5' }],
        'base': ['1rem', { lineHeight: '1.5' }],
        'lg': ['1.5rem', { lineHeight: '1.3' }],
        'xl': ['1.5rem', { lineHeight: '1.3' }],
        '2xl': ['1.5rem', { lineHeight: '1.3' }],
      },
      lineHeight: {
        'tight': '1.25',
        'snug': '1.375',
        'normal': '1.5',
        'relaxed': '1.625',
        'loose': '2',
      },
      letterSpacing: {
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'normal': '0',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--on-background))",
        "on-background": "hsl(var(--on-background))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          "on-surface": "hsl(var(--on-surface))",
          variant: "hsl(var(--surface-variant))",
          "on-variant": "hsl(var(--on-surface-variant))",
        },
        brown: {
          50: "hsl(var(--brown-50))",
          100: "hsl(var(--brown-100))",
          200: "hsl(var(--brown-200))",
          300: "hsl(var(--brown-300))",
          400: "hsl(var(--brown-400))",
          500: "hsl(var(--brown-500))",
          600: "hsl(var(--brown-600))",
          700: "hsl(var(--brown-700))",
          800: "hsl(var(--brown-800))",
          900: "hsl(var(--brown-900))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        info: {
          DEFAULT: "hsl(var(--info))",
          foreground: "hsl(var(--info-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        error: {
          DEFAULT: "hsl(var(--error))",
          foreground: "hsl(var(--on-error))",
          container: "hsl(var(--error-container))",
          "on-container": "hsl(var(--on-error-container))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
          container: "hsl(var(--warning-container))",
          "on-container": "hsl(var(--on-warning-container))",
        },
        info: {
          DEFAULT: "hsl(var(--info))",
          foreground: "hsl(var(--info-foreground))",
          container: "hsl(var(--info-container))",
          "on-container": "hsl(var(--on-info-container))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
          container: "hsl(var(--success-container))",
          "on-container": "hsl(var(--on-success-container))",
        },
        outline: {
          DEFAULT: "hsl(var(--outline))",
          variant: "hsl(var(--outline-variant))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        /* Modern Rounded Corners */
        'sm': '0.5rem',    /* 8px */
        'md': '0.75rem',   /* 12px */
        'lg': '1rem',      /* 16px - Cards */
        'xl': '1.25rem',   /* 20px */
        '2xl': '1.5rem',   /* 24px - Large cards */
        'full': '9999px',  /* Full circle */
        'button': '0.75rem', /* 12px - Buttons */
        'card': '1rem',    /* 16px - Cards */
        'pill': '1.5rem',  /* 24px - Pills */
        DEFAULT: "1rem",   /* 16px default */
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "fade-in-up": "fade-in-up 0.4s ease-out",
        "slide-up": "slide-up 0.4s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      boxShadow: {
        /* Modern Shadows */
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      spacing: {
        /* Material Design 3 - 8dp Grid System */
        /* Base unit: 4dp (0.25rem) */
        'dp-1': '0.25rem',   /* 4dp */
        'dp-2': '0.5rem',    /* 8dp */
        'dp-3': '0.75rem',   /* 12dp */
        'dp-4': '1rem',      /* 16dp */
        'dp-5': '1.25rem',   /* 20dp */
        'dp-6': '1.5rem',    /* 24dp */
        'dp-8': '2rem',      /* 32dp */
        'dp-10': '2.5rem',   /* 40dp */
        'dp-12': '3rem',     /* 48dp */
        'dp-16': '4rem',     /* 64dp */
        /* Legacy spacing */
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
