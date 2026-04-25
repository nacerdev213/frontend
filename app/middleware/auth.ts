import type { RouteLocationNormalized } from '#vue-router'

export default defineNuxtRouteMiddleware(async (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    const { isAuthenticated, fetchUser } = useAuth()
    const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 30, path: '/' })

    // If we have a token but state is null, try to fetch user.
    // Limit how long we wait for fetchUser so a slow backend doesn't hang SSR.
    if (token.value && !isAuthenticated.value) {
        try {
            await Promise.race([
                fetchUser(),
                new Promise((_, reject) => setTimeout(() => reject(new Error('fetchUser timeout')), 3000)),
            ])
        } catch (e) {
            // fetchUser failed or timed out — continue and let the guard handle unauthenticated state
        }
    }

    // Protect /admin and /activate routes
    const isProtected = to.path.startsWith('/admin') || to.path.startsWith('/activate')
    const isAuthPage = ['/admin/login', '/admin/register'].includes(to.path)

    if (isProtected && !isAuthPage) {
        if (!isAuthenticated.value) {
            // Save intended path for redirection after login
            const intended = useCookie('auth_intended', { maxAge: 60 * 10, path: '/' })
            intended.value = to.fullPath

            // Extract card UUID from path if it's an /activate route
            let cardUuid = to.query.card as string
            if (!cardUuid && to.path.startsWith('/activate/')) {
                cardUuid = to.params.uuid as string
            }

            if (cardUuid) {
                return navigateTo({ path: '/admin/login', query: { card: cardUuid } })
            }

            return navigateTo('/admin/login')
        }
    }

    // Redirect already logged in users from login/register
    if (['/admin/login', '/admin/register'].includes(to.path) && isAuthenticated.value) {
        return navigateTo('/admin')
    }
})
