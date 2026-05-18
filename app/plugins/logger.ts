import { useRuntimeConfig } from '#imports'

export default defineNuxtPlugin((nuxtApp) => {
    if (import.meta.dev) return

    const config = useRuntimeConfig()
    const beaconUrl = `${config.public.apiBase}/logs`

    const origError = console.error
    console.error = function (...args: any[]) {
        origError.apply(console, args)
        try {
            const body = JSON.stringify({
                level: 'error',
                context: 'global',
                message: args.map(a => typeof a === 'object' ? (a?.message || JSON.stringify(a)) : String(a)).join(' '),
                data: args.filter(a => typeof a === 'object'),
                timestamp: new Date().toISOString(),
            })
            navigator.sendBeacon(beaconUrl, body)
        } catch { }
    }

    nuxtApp.vueApp.config.errorHandler = (err, _instance, info) => {
        origError('Vue Error:', err, info)
        try {
            const body = JSON.stringify({
                level: 'error',
                context: 'vue',
                message: err instanceof Error ? err.message : String(err),
                data: { stack: err instanceof Error ? err.stack : null, info },
                timestamp: new Date().toISOString(),
            })
            navigator.sendBeacon(beaconUrl, body)
        } catch { }
    }
})
