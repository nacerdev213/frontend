import { useI18n } from '#imports'

export function useTranslate() {
    const { locale } = useI18n()

    const t_attr = (val: any) => {
        if (!val) return ''
        if (typeof val === 'string') {
            try {
                const parsed = JSON.parse(val)
                return translateObject(parsed, locale.value)
            } catch (e) {
                return val
            }
        }
        return translateObject(val, locale.value)
    }

    const translateObject = (obj: any, currentLocale: string) => {
        if (!obj) return ''
        if (obj[currentLocale]) return obj[currentLocale]

        // Fallback to English
        if (obj['en']) return obj['en']

        // Final fallback: any available translation
        const keys = Object.keys(obj)
        if (keys.length > 0) return obj[keys[0]]

        return ''
    }

    const fixUrl = (val: any) => {
        if (!val || typeof val !== 'string') return val
        if (val.includes('localhost:8000')) {
            return val.replace('http://localhost:8000', 'https://be.menuo.net')
        }
        return val
    }

    return {
        t_attr,
        fixUrl
    }
}
