import { ref, computed } from 'vue'
import { useApi, useCookie, navigateTo } from '#imports'


interface User {
    id: number
    name: string
    email: string
    role: string
}

interface Restaurant {
    id: number
    name: string
    slug: string
    description: string
    logo: string | null
    cover_image: string | null
    theme_id: number
    style_settings: Record<string, any>
    menu_type: 'image' | 'digital'
    has_basic_pro: boolean
    is_active: boolean
}

const user = ref<User | null>(null)
const restaurant = ref<Restaurant | null>(null)
const restaurants = ref<Restaurant[]>([])
const isAuthenticated = computed(() => !!user.value)

export function useAuth() {
    const api = useApi()
    const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 30, path: '/', watch: true })

    async function login(email: string, password: string, card_uuid?: string) {
        const response = await api.post<{ user: User; restaurant: Restaurant; token: string }>(
            '/auth/login',
            { email, password }
        )
        user.value = response.user
        restaurant.value = response.restaurant
        token.value = response.token

        // If card_uuid provided, it will be handled by the caller (redirection)

        return response
    }

    async function register(data: { name: string; email: string; password: string; password_confirmation: string; restaurant_name: string; card_uuid?: string }) {
        const response = await api.post<{ user: User; restaurant: Restaurant; token: string }>(
            '/auth/register',
            data
        )
        user.value = response.user
        restaurant.value = response.restaurant
        token.value = response.token

        return response
    }

    async function fetchUser() {
        if (!token.value) return null
        try {
            // Parallel fetch: User/ActiveRestaurant AND All Restaurants
            // Actually, we can just fetch 'me' (which returns active context if header set) 
            // and separate 'restaurants' call.

            const [meRes, restRes] = await Promise.all([
                api.get<{ user: User; restaurant: Restaurant }>('/auth/me').catch(() => null),
                api.get<Restaurant[]>('/restaurants').catch(() => [])
            ])

            if (!meRes) throw new Error('Auth failed')

            user.value = meRes.user
            restaurant.value = meRes.restaurant

            // @ts-ignore
            restaurants.value = restRes || []

            // If no active restaurant set but we have some, set first one
            const activeId = useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' })
            if (restaurants.value.length > 0) {
                const currentId = Number(activeId.value)
                const exists = restaurants.value.some(r => r.id === currentId)
                if (!activeId.value || !exists) {
                    const first = restaurants.value[0]
                    if (first) {
                        switchRestaurant(first.id)
                    }
                }
            }

            return meRes
        } catch (e: any) {
            // Only logout if it's a 401 Unauthorized error
            // Generic network errors or 500s shouldn't wipe the session
            if (e?.statusCode === 401 || e?.response?.status === 401) {
                token.value = null
                user.value = null
                restaurant.value = null
                restaurants.value = []
                useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' }).value = null
            }
            return null
        }
    }

    function switchRestaurant(id: number) {
        const target = restaurants.value.find(r => r.id === id)
        if (target) {
            const cookie = useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' })
            cookie.value = String(id)
            restaurant.value = target
            // We might need to reload or re-fetch data dependent on restaurant context
            // Ideally, simple page reload or reactive refresh
            location.reload()
        }
    }

    function logout() {
        token.value = null
        useCookie('active_restaurant_id', { maxAge: 60 * 60 * 24 * 30, path: '/' }).value = null
        user.value = null
        restaurant.value = null
        restaurants.value = []
        navigateTo('/admin/login')
    }

    return {
        user: computed(() => user.value),
        restaurant: computed(() => restaurant.value),
        restaurants: computed(() => restaurants.value),
        isAuthenticated,
        login,
        register,
        fetchUser,
        switchRestaurant,
        logout,
    }
}
