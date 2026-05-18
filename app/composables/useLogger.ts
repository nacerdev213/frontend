import { useRuntimeConfig } from '#imports'

const levels = ['debug', 'info', 'warn', 'error'] as const
type LogLevel = typeof levels[number]

let beaconUrl = ''

export function useLogger(context = 'app') {
    if (!beaconUrl) {
        const config = useRuntimeConfig()
        beaconUrl = `${config.public.apiBase}/logs`
    }

    const isDev = import.meta.dev

    function send(level: LogLevel, message: string, data?: any) {
        if (isDev) {
            const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log
            fn(`[${context}] ${message}`, data || '')
            return
        }
        try {
            const body = JSON.stringify({ level, context, message, data, timestamp: new Date().toISOString() })
            navigator.sendBeacon(beaconUrl, body)
        } catch {
            // silently fail
        }
    }

    return {
        debug: (msg: string, data?: any) => send('debug', msg, data),
        info: (msg: string, data?: any) => send('info', msg, data),
        warn: (msg: string, data?: any) => send('warn', msg, data),
        error: (msg: string, data?: any) => send('error', msg, data),
    }
}
