<script setup lang="ts">
const { setPageMeta } = useSeo()
setPageMeta('Login')

const authStore = useAuthStore()
const toast = useToast()

// Redirect if already logged in
if (authStore.isLoggedIn) {
  navigateTo('/account')
}

const isLogin = ref(true)
const email = ref('')
const password = ref('')
const firstName = ref('')
const lastName = ref('')
const loading = ref(false)
const errorMsg = ref('')

function validate(): string | null {
  if (!email.value.trim()) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return 'Please enter a valid email address.'
  if (!password.value) return 'Password is required.'
  if (password.value.length < 5) return 'Password must be at least 5 characters.'
  if (!isLogin.value) {
    if (!firstName.value.trim()) return 'First name is required.'
    if (!lastName.value.trim()) return 'Last name is required.'
  }
  return null
}

async function handleSubmit() {
  errorMsg.value = ''

  const validationError = validate()
  if (validationError) {
    errorMsg.value = validationError
    return
  }

  loading.value = true
  try {
    if (isLogin.value) {
      await authStore.login(email.value.trim(), password.value)
      toast.success('Welcome back!')
    } else {
      await authStore.register(email.value.trim(), password.value, firstName.value.trim(), lastName.value.trim())
      toast.success('Account created successfully!')
    }
    navigateTo('/account')
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : 'Something went wrong. Please try again.'
    errorMsg.value = msg
    toast.error(msg)
  } finally {
    loading.value = false
  }
}

function toggleMode() {
  isLogin.value = !isLogin.value
  errorMsg.value = ''
}
</script>

<template>
  <div class="login-page">
    <div class="login-page__container">
      <h1 class="login-page__title">{{ isLogin ? 'Sign In' : 'Create Account' }}</h1>
      <p class="login-page__subtitle">
        {{ isLogin ? 'Welcome back to NOCTÉ.' : 'Join NOCTÉ for a personalised experience.' }}
      </p>

      <form class="login-page__form" novalidate @submit.prevent="handleSubmit">
        <template v-if="!isLogin">
          <div class="login-page__field">
            <label for="firstName" class="login-page__label">First Name</label>
            <input
              id="firstName"
              v-model="firstName"
              type="text"
              autocomplete="given-name"
              class="login-page__input"
              :class="{ 'login-page__input--error': errorMsg && !firstName.trim() && !isLogin }"
            />
          </div>
          <div class="login-page__field">
            <label for="lastName" class="login-page__label">Last Name</label>
            <input
              id="lastName"
              v-model="lastName"
              type="text"
              autocomplete="family-name"
              class="login-page__input"
              :class="{ 'login-page__input--error': errorMsg && !lastName.trim() && !isLogin }"
            />
          </div>
        </template>

        <div class="login-page__field">
          <label for="email" class="login-page__label">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            autocomplete="email"
            class="login-page__input"
            :class="{ 'login-page__input--error': errorMsg && !email.trim() }"
          />
        </div>

        <div class="login-page__field">
          <label for="password" class="login-page__label">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            :autocomplete="isLogin ? 'current-password' : 'new-password'"
            class="login-page__input"
            :class="{ 'login-page__input--error': errorMsg && !password }"
          />
        </div>

        <p v-if="errorMsg" class="login-page__error" role="alert">{{ errorMsg }}</p>

        <button type="submit" class="login-page__submit" :disabled="loading">
          <template v-if="loading">
            <span class="login-page__spinner" aria-hidden="true" />
            Please wait...
          </template>
          <template v-else>
            {{ isLogin ? 'Sign In' : 'Create Account' }}
          </template>
        </button>
      </form>

      <button class="login-page__toggle" @click="toggleMode">
        {{ isLogin ? "Don't have an account? Create one" : 'Already have an account? Sign in' }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login-page {
  padding: 80px 0;

  &__container {
    max-width: 420px;
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    text-align: center;
    margin-bottom: 8px;
  }

  &__subtitle {
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    color: var(--muted);
    text-align: center;
    margin-bottom: 40px;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__label {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }

  &__input {
    padding: 14px 20px;
    background: var(--bg3);
    border: 1px solid var(--line2);
    color: var(--ink);
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    transition: border-color 0.2s ease;

    &::placeholder { color: var(--muted); }
    &:focus { outline: none; border-color: var(--gold); }

    &--error {
      border-color: #c45;
    }
  }

  &__error {
    color: #c45;
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    margin: 0;
    padding: 10px 16px;
    background: rgba(204, 68, 85, 0.08);
    border: 1px solid rgba(204, 68, 85, 0.2);
  }

  &__submit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    background: var(--gold);
    color: #15120c;
    border: none;
    font-family: 'Jost', sans-serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    margin-top: 4px;
    transition: background 0.2s ease;

    &:hover { background: var(--gold-soft); }
    &:disabled { opacity: 0.6; cursor: not-allowed; }
  }

  &__spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(21, 18, 12, 0.3);
    border-top-color: #15120c;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }

  &__toggle {
    display: block;
    margin: 24px auto 0;
    background: none;
    border: none;
    color: var(--muted);
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    cursor: pointer;
    transition: color 0.2s ease;

    &:hover { color: var(--ink); }
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
