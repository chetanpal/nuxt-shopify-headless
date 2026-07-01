<script setup lang="ts">
const email = ref('')
const submitted = ref(false)
const loading = ref(false)
const error = ref<string | null>(null)

async function handleSubmit() {
  if (!email.value || loading.value) return

  loading.value = true
  error.value = null

  try {
    await $fetch('/api/newsletter', {
      method: 'POST',
      body: { email: email.value },
    })
    submitted.value = true
    email.value = ''
  } catch {
    error.value = 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="newsletter">
    <div class="newsletter__container">
      <Transition name="fade" mode="out-in">
        <div v-if="submitted" class="newsletter__success">
          <p class="newsletter__success-text">Thank you for subscribing!</p>
          <p class="newsletter__success-sub">Your 10% discount code is on its way.</p>
        </div>

        <div v-else class="newsletter__content">
          <header class="newsletter__header">
            <h2 class="newsletter__title">10% Off Your First Ritual</h2>
            <p class="newsletter__subtitle">Subscribe for exclusive offers and skincare tips</p>
          </header>

          <form class="newsletter__form" novalidate @submit.prevent="handleSubmit">
            <div class="newsletter__field-group">
              <label for="newsletter-email" class="newsletter__label">Email address</label>
              <div class="newsletter__input-row">
                <input
                  id="newsletter-email"
                  v-model="email"
                  type="email"
                  class="newsletter__input"
                  placeholder="your@email.com"
                  autocomplete="email"
                  required
                  :disabled="loading"
                />
                <button
                  type="submit"
                  class="newsletter__button"
                  :disabled="loading || !email"
                  :aria-busy="loading"
                >
                  <span v-if="loading" aria-hidden="true">…</span>
                  <span v-else>Subscribe</span>
                </button>
              </div>
            </div>

            <Transition name="fade">
              <p v-if="error" class="newsletter__error" role="alert">{{ error }}</p>
            </Transition>

            <p class="newsletter__legal">
              By subscribing you agree to our
              <NuxtLink to="/pages/privacy-policy">Privacy Policy</NuxtLink>.
              Unsubscribe anytime.
            </p>
          </form>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped lang="scss">
.newsletter {
  padding: 80px 0;
  border-top: 1px solid var(--line, rgba(242, 237, 227, 0.1));

  &__container {
    max-width: var(--max-w, 1520px);
    margin: 0 auto;
    padding: 0 var(--pad, clamp(16px, 4vw, 48px));
    display: flex;
    justify-content: center;
  }

  &__content {
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
    text-align: center;
  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
    line-height: 1.1;
  }

  &__subtitle {
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
  }

  &__form {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__field-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }

  &__input-row {
    display: flex;
    gap: 0;
  }

  &__input {
    flex: 1;
    min-width: 0;
    padding: 14px 16px;
    background: var(--bg3, #131210);
    border: 1px solid var(--line, rgba(242, 237, 227, 0.1));
    border-right: none;
    color: var(--ink);
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    font-weight: 300;
    outline: none;
    transition: border-color 0.2s ease;
    appearance: none;

    &::placeholder {
      color: var(--muted);
    }

    &:focus {
      border-color: var(--gold);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  &__button {
    flex-shrink: 0;
    padding: 14px 24px;
    background: var(--gold);
    color: #0C0B0A;
    border: 1px solid var(--gold);
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    cursor: pointer;
    transition: background 0.2s ease;
    white-space: nowrap;

    &:hover:not(:disabled) {
      background: var(--gold-soft, #E4CE9C);
      border-color: var(--gold-soft, #E4CE9C);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__error {
    font-family: 'Jost', sans-serif;
    font-size: 13px;
    color: #d9534f;
    margin: 0;
    text-align: center;
  }

  &__legal {
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
    line-height: 1.6;

    a {
      color: var(--gold);
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  &__success {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__success-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 300;
    color: var(--ink);
    margin: 0;
  }

  &__success-sub {
    font-family: 'Jost', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: var(--muted);
    margin: 0;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
