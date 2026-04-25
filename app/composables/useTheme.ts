import { ref, computed } from 'vue'

export const fontPairs: Record<string, { heading: string; body: string }> = {
    'glassmorphism': { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    'golden-luxury': { heading: "'Cinzel', serif", body: "'Playfair Display', serif" },
    'minimalist-light': { heading: "'Inter', sans-serif", body: "'Inter', sans-serif" },
    'neon-dark': { heading: "'Orbitron', sans-serif", body: "'Recursive', sans-serif" },
    'rustic-wood': { heading: "'Lora', serif", body: "'Source Sans Pro', sans-serif" },
    'playful-vibrant': { heading: "'Fredoka One', cursive", body: "'Quicksand', sans-serif" },
    'luxury': { heading: "'Playfair Display', serif", body: "'Lato', sans-serif" },
    'fast-food-modern': { heading: "'Poppins', sans-serif", body: "'Inter', sans-serif" },
    'cafe-cozy': { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
    'traditional': { heading: "'Playfair Display', serif", body: "'Lora', serif" },
    'pizzeria': { heading: "'Oswald', sans-serif", body: "'Inter', sans-serif" },
    'seafood-sushi': { heading: "'Outfit', sans-serif", body: "'Inter', sans-serif" },
}

export const themeDefaults: Record<string, any> = {
    'glassmorphism': {
        primary: '#ffffff',
        secondary: '#8b5cf6',
        accent: '#06b6d4',
        surface: 'rgba(255, 255, 255, 0.1)',
        surfaceAlt: 'rgba(255, 255, 255, 0.05)',
        text: '#ffffff',
        card: 'rgba(255, 255, 255, 0.2)',
        dark: { primary: '#ffffff', secondary: '#7c3aed', accent: '#0891b2', surface: '#0f172a', surfaceAlt: '#1e293b', text: '#f8fafc', card: '#1e293b' }
    },
    'golden-luxury': {
        primary: '#d4af37',
        secondary: '#1a1a1a',
        accent: '#d4af37',
        surface: '#1a1a1a',
        surfaceAlt: '#262626',
        text: '#ffffff',
        card: '#262626',
        dark: { primary: '#d4af37', secondary: '#0a0a0a', accent: '#d4af37', surface: '#000000', surfaceAlt: '#121212', text: '#ffffff', card: '#121212' }
    },
    'minimalist-light': {
        primary: '#000000',
        secondary: '#f5f5f5',
        accent: '#000000',
        surface: '#ffffff',
        surfaceAlt: '#fafafa',
        text: '#000000',
        card: '#ffffff',
        dark: { primary: '#ffffff', secondary: '#1a1a1a', accent: '#ffffff', surface: '#000000', surfaceAlt: '#0a0a0a', text: '#ffffff', card: '#0a0a0a' }
    },
    'neon-dark': {
        primary: '#00f3ff',
        secondary: '#0a0a0a',
        accent: '#ff00ff',
        surface: '#0a0a0a',
        surfaceAlt: '#1a1a1a',
        text: '#ffffff',
        card: '#1a1a1a',
        dark: { primary: '#00f3ff', secondary: '#050505', accent: '#ff00ff', surface: '#000000', surfaceAlt: '#0a0a0a', text: '#ffffff', card: '#0a0a0a' }
    },
    'rustic-wood': {
        primary: '#8b4513',
        secondary: '#deb887',
        accent: '#8b4513',
        surface: '#f4e4bc',
        surfaceAlt: '#ede0c8',
        text: '#5d4037',
        card: '#ffffff',
        dark: { primary: '#a0522d', secondary: '#8b4513', accent: '#a0522d', surface: '#2d1b0d', surfaceAlt: '#3e2723', text: '#d7ccc8', card: '#3e2723' }
    },
    'playful-vibrant': {
        primary: '#ff4757',
        secondary: '#2f3542',
        accent: '#ffa502',
        surface: '#ffffff',
        surfaceAlt: '#f1f2f6',
        text: '#2f3542',
        card: '#ffffff',
        dark: { primary: '#ff6b81', secondary: '#1e272e', accent: '#eccc68', surface: '#2f3542', surfaceAlt: '#57606f', text: '#ffffff', card: '#57606f' }
    },
    'fine-dining': {
        primary: '#D4AF37', // Gold
        secondary: '#121212', // Charcoal Black
        accent: '#D4AF37',
        surface: '#F5F5DC', // Cream
        surfaceAlt: '#E8E8D0',
        text: '#121212',
        card: '#ffffff',
        dark: { primary: '#D4AF37', secondary: '#000000', accent: '#D4AF37', surface: '#121212', surfaceAlt: '#1a1a1a', text: '#F5F5DC', card: '#1a1a1a' }
    },
    'fast-food': {
        primary: '#e63946', // Red
        secondary: '#ffb703', // Yellow
        accent: '#e63946',
        surface: '#ffffff',
        surfaceAlt: '#f8f9fa',
        text: '#1a1a1a',
        card: '#ffffff',
        dark: { primary: '#ef4444', secondary: '#facc15', accent: '#ef4444', surface: '#111827', surfaceAlt: '#1f2937', text: '#f9fafb', card: '#1f2937' }
    },
    'cafe-bakery': {
        primary: '#fbc3bc', // Pastel Pink
        secondary: '#6d4c41', // Soft Brown
        accent: '#b7e4c7', // Mint Green
        surface: '#fff9f9',
        surfaceAlt: '#f8f1f1',
        text: '#6d4c41',
        card: '#ffffff',
        dark: { primary: '#fbc3bc', secondary: '#fbc3bc', accent: '#b7e4c7', surface: '#2d1b0d', surfaceAlt: '#3e2723', text: '#d7ccc8', card: '#3e2723' }
    },
    'traditional': {
        primary: '#8b4513',
        secondary: '#4a2a18',
        accent: '#efdc9c',
        surface: '#fff9f1',
        surfaceAlt: '#fff4e8',
        text: '#2c1810',
        card: '#ffffff',
        dark: { primary: '#efdc9c', secondary: '#8b4513', accent: '#efdc9c', surface: '#2c1810', surfaceAlt: '#3d2b1f', text: '#fdf8f4', card: '#3d2b1f' }
    },
    'pizzeria': {
        primary: '#c0392b',
        secondary: '#ff6b6b',
        accent: '#f1c40f',
        surface: '#fff9f9',
        surfaceAlt: '#fef2f2',
        text: '#450a0a',
        card: '#ffffff',
        dark: { primary: '#ef4444', secondary: '#991b1b', accent: '#f59e0b', surface: '#110202', surfaceAlt: '#2d0a0a', text: '#fee2e2', card: '#2d0a0a' }
    },
    'seafood-sushi': {
        primary: '#00695c',
        secondary: '#00bcd4',
        accent: '#7ff9ff',
        surface: '#edfdfd',
        surfaceAlt: '#e8f8fb',
        text: '#0c4b4b',
        card: '#ffffff',
        dark: { primary: '#2dd4bf', secondary: '#00695c', accent: '#7ff9ff', surface: '#041d1d', surfaceAlt: '#0a2e2e', text: '#ccfbf1', card: '#0a2e2e' }
    }
}

export function useTheme() {
    const activeTheme = ref('classic-fine')
    const customStyles = ref<Record<string, any>>({})

    function applyBaseStyles(theme: string) {
        if (!process.client) return
        const root = document.documentElement
        const colors = themeDefaults[theme]
        const fonts = fontPairs[theme]

        if (colors) {
            const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            const activeColors = isDark && colors.dark ? colors.dark : colors

            root.style.setProperty('--color-primary', activeColors.primary)
            root.style.setProperty('--color-secondary', activeColors.secondary)
            root.style.setProperty('--color-accent', activeColors.accent)
            root.style.setProperty('--color-surface', activeColors.surface)
            root.style.setProperty('--color-surface-alt', activeColors.surfaceAlt)
            root.style.setProperty('--color-on-surface', activeColors.text)
            root.style.setProperty('--color-muted', activeColors.text + '80')
        }

        if (fonts) {
            root.style.setProperty('--font-heading', fonts.heading)
            root.style.setProperty('--font-body', fonts.body)
        }

        root.setAttribute('data-theme', theme)
    }

    function setTheme(theme: string) {
        activeTheme.value = theme
        applyBaseStyles(theme)
    }

    function applyStyleConfig(config: Record<string, any>) {
        if (!process.client) return
        customStyles.value = { ...config }
        const root = document.documentElement

        if (config.primary_color) root.style.setProperty('--color-primary', config.primary_color)
        if (config.secondary_color) root.style.setProperty('--color-secondary', config.secondary_color)
        if (config.accent_color) root.style.setProperty('--color-accent', config.accent_color)
        if (config.font_heading) root.style.setProperty('--font-heading', `'${config.font_heading}', sans-serif`)
        if (config.font_body) root.style.setProperty('--font-body', `'${config.font_body}', sans-serif`)
    }

    function resetCustomStyles() {
        setTheme(activeTheme.value)
        customStyles.value = {}
    }

    return {
        activeTheme,
        setTheme,
        applyStyleConfig,
        resetCustomStyles,
        themeDefaults,
        fontPairs
    }
}


