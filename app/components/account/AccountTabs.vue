<script setup lang="ts">
const route = useRoute()
const authStore = useAuthStore()

const tabs = [
  { label: 'Account', path: '/account' },
  { label: 'Orders', path: '/account/orders' },
  { label: 'Wishlist', path: '/account/wishlist' },
]

function isActive(path: string) {
  return route.path === path
}
</script>

<template>
  <nav class="account-tabs">
    <NuxtLink
      v-for="tab in tabs"
      :key="tab.path"
      :to="tab.path"
      class="account-tabs__link"
      :class="{ 'account-tabs__link--active': isActive(tab.path) }"
    >
      {{ tab.label }}
    </NuxtLink>
    <button class="account-tabs__link account-tabs__link--btn" @click="authStore.logout()">
      Sign Out
    </button>
  </nav>
</template>

<style scoped lang="scss">
.account-tabs {
  display: flex;
  gap: 24px;
  margin: 24px 0;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);

  &__link {
    font-family: var(--font-body);
    font-size: 12px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.2s ease;
    padding-bottom: 4px;
    border-bottom: 2px solid transparent;

    &:hover { color: var(--gold); }

    &--active {
      color: var(--gold);
      border-bottom-color: var(--gold);
    }

    &--btn {
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      cursor: pointer;
      margin-left: auto;
    }
  }
}
</style>
