import { computed } from 'vue'

export interface ThemeSettings {
  primary_color: string
  secondary_color: string
  font_family: 'sans' | 'serif'
  border_radius: 'none' | 'md' | 'lg' | 'full'
  card_style: 'flat' | 'elevated' | 'glass'
  image_style: 'rounded' | 'circle' | 'full'
  layout_type: 'list' | 'grid' | 'masonry'
  animation: 'fade' | 'slide'
}

export const defaultSettings: ThemeSettings = {
  primary_color: '#3b82f6', // blue-500
  secondary_color: '#64748b', // slate-500
  font_family: 'sans',
  border_radius: 'lg',
  card_style: 'elevated',
  image_style: 'rounded',
  layout_type: 'grid',
  animation: 'fade'
}

export function useDynamicTheme(settings: ThemeSettings | null | undefined) {
  const activeSettings = computed(() => ({
    ...defaultSettings,
    ...(settings || {})
  }))

  const cssVariables = computed(() => {
    const s = activeSettings.value
    
    const radiusMap = {
      none: '0px',
      md: '0.5rem',
      lg: '1.25rem',
      full: '9999px'
    }

    const fonts = {
      sans: "'Inter', sans-serif",
      serif: "'Playfair Display', serif"
    }

    return {
      '--primary-color': s.primary_color,
      '--secondary-color': s.secondary_color,
      '--font-main': fonts[s.font_family] || fonts.sans,
      '--radius-base': radiusMap[s.border_radius] || radiusMap.lg,
      '--card-bg': s.card_style === 'glass' ? 'rgba(255, 255, 255, 0.7)' : '#ffffff',
      '--card-shadow': s.card_style === 'elevated' ? '0 10px 40px -10px rgba(0,0,0,0.1)' : 'none',
      '--card-border': s.card_style === 'flat' ? '1px solid #e5e7eb' : 'none',
      '--image-radius': s.image_style === 'circle' ? '50%' : (s.image_style === 'full' ? '0' : '1.25rem'),
    }
  })

  const layoutClasses = computed(() => {
    switch (activeSettings.value.layout_type) {
      case 'grid': return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
      case 'masonry': return 'columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8'
      case 'list': 
      default: return 'flex flex-col gap-6'
    }
  })

  return {
    activeSettings,
    cssVariables,
    layoutClasses
  }
}
