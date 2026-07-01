import { defineStore } from 'pinia'
import type { Customer } from '~/types/customer'
import type { Order } from '~/types/customer'

export const useAuthStore = defineStore('auth', () => {
  const customer = ref<Customer | null>(null)
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const accessToken = useCookie<string | null>('nocte-customer-token', {
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax',
  })

  const isLoggedIn = computed(() => !!accessToken.value && !!customer.value)
  const displayName = computed(() => customer.value?.displayName ?? '')

  const { login: apiLogin, register: apiRegister, logout: apiLogout, getCustomer } = useCustomer()

  async function login(email: string, password: string) {
    loading.value = true
    try {
      const tokenData = await apiLogin(email, password)
      accessToken.value = tokenData.accessToken
      await fetchCustomer()
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, password: string, firstName?: string, lastName?: string) {
    loading.value = true
    try {
      await apiRegister(email, password, firstName, lastName)
      await login(email, password)
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    if (accessToken.value) {
      try {
        await apiLogout(accessToken.value)
      } catch {
        // Token may already be expired
      }
    }
    accessToken.value = null
    customer.value = null
    orders.value = []
    navigateTo('/')
  }

  async function fetchCustomer() {
    if (!accessToken.value) return
    try {
      const data = await getCustomer(accessToken.value)
      if (data) {
        customer.value = data.customer
        orders.value = data.orders
      } else {
        accessToken.value = null
        customer.value = null
      }
    } catch {
      accessToken.value = null
      customer.value = null
    }
  }

  async function init() {
    if (accessToken.value && !customer.value) {
      await fetchCustomer()
    }
  }

  return {
    customer,
    orders,
    loading,
    isLoggedIn,
    displayName,
    login,
    register,
    logout,
    fetchCustomer,
    init,
  }
})
