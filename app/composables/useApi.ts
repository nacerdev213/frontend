import { useRuntimeConfig, useCookie } from '#imports'

interface ApiOptions {
    method?: string
    body?: any
    headers?: Record<string, string>
}

export function useApi() {
    const config = useRuntimeConfig()
    const baseURL = config.public.apiBase as string
    const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 30, path: '/' })

    async function request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
        // Get current locale from nuxt app
        const nuxtApp = useNuxtApp()
        const locale = nuxtApp.$i18n?.locale?.value || 'ar'

        const headers: Record<string, string> = {
            Accept: 'application/json',
            'Accept-Language': locale,
            ...options.headers,
        }

        const isFormData = options.body && typeof options.body.append === 'function'

        if (!isFormData) {
            headers['Content-Type'] = 'application/json'
        }

        if (token.value) {
            headers.Authorization = `Bearer ${token.value}`
        }

        const activeRestaurantId = useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' })
        if (activeRestaurantId.value && !headers['X-Restaurant-ID']) {
            headers['X-Restaurant-ID'] = String(activeRestaurantId.value)
        }

        const response = await $fetch<T>(`${baseURL}${endpoint}`, {
            method: (options.method || 'GET') as any,
            headers,
            body: options.body,
            // Prevent SSR or slow clients from hanging too long — default 5s
            timeout: 5000,
        })

        return response
    }

    return {
        get: <T>(endpoint: string, options?: ApiOptions) => request<T>(endpoint, options),
        post: <T>(endpoint: string, body?: any, options?: ApiOptions) => request<T>(endpoint, { method: 'POST', body, ...options }),
        put: <T>(endpoint: string, body?: any, options?: ApiOptions) => request<T>(endpoint, { method: 'PUT', body, ...options }),
        delete: <T>(endpoint: string, options?: ApiOptions) => request<T>(endpoint, { method: 'DELETE', ...options }),
    }
}
