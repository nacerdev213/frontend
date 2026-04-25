export default defineNuxtRouteMiddleware(async (to, from) => {
    // Only handle root path
    if (to.path !== '/') return

    const { isAuthenticated, fetchUser } = useAuth()
    const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 30, path: '/' })

    // If we have a token but state is null, try to fetch user.
    // Limit wait so a slow backend doesn't hang SSR.
    if (token.value && !isAuthenticated.value) {
        try {
            await Promise.race([
                fetchUser(),
                new Promise((_, reject) => setTimeout(() => reject(new Error('fetchUser timeout')), 3000)),
            ])
        } catch (e) {
            // fetchUser failed or timed out — continue
        }
    }

    if (isAuthenticated.value) {
        return navigateTo('/admin')
    }
    
    return navigateTo('/admin/login')
})
