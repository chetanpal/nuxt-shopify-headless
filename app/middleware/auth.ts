export default defineNuxtRouteMiddleware(async () => {
  const authStore = useAuthStore()

  // Ensure session is restored (may not have completed yet during SSR)
  if (!authStore.isLoggedIn) {
    await authStore.init()
  }

  if (!authStore.isLoggedIn) {
    return navigateTo('/account/login')
  }
})
