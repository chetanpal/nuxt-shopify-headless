<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { setPageMeta } = useSeo()
setPageMeta('Account')

const authStore = useAuthStore()
</script>

<template>
  <div class="account-page">
    <div class="account-page__container">
      <Breadcrumb :items="[{ label: 'Home', path: '/' }, { label: 'Account' }]" />
      <h1 class="account-page__title">My Account</h1>
      <p class="account-page__greeting">Welcome back, {{ authStore.displayName }}</p>
      <AccountTabs />

      <div v-if="authStore.orders.length" class="account-page__recent">
        <h2 class="account-page__subtitle">Recent Orders</h2>
        <div v-for="order in authStore.orders.slice(0, 5)" :key="order.id" class="account-page__order">
          <div>
            <span class="account-page__order-num">#{{ order.orderNumber }}</span>
            <span class="account-page__order-date">{{ new Date(order.processedAt).toLocaleDateString() }}</span>
          </div>
          <span class="account-page__order-status">{{ order.fulfillmentStatus || order.financialStatus }}</span>
          <span class="account-page__order-total">{{ formatCurrency(order.total, order.currencyCode) }}</span>
        </div>
      </div>
      <div v-else class="account-page__empty">
        <p>No recent orders.</p>
        <NuxtLink to="/collections/all" class="account-page__shop">Start Shopping</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.account-page {
  padding: 32px 0 80px;

  &__container {
    max-width: var(--max-w);
    margin: 0 auto;
    padding: 0 var(--pad);
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(32px, 4vw, 44px);
    font-weight: 300;
    color: var(--ink);
    margin: 20px 0 8px;
  }

  &__greeting {
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--muted);
    margin-bottom: 0;
  }

  &__subtitle {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 400;
    color: var(--ink);
    margin-bottom: 20px;
  }

  &__order {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
    font-family: var(--font-body);
    font-size: 14px;
    gap: 16px;
    max-width: 800px;
  }

  &__order-num { color: var(--ink); }
  &__order-date { color: var(--muted); margin-left: 12px; font-size: 12px; }
  &__order-status { color: var(--gold); font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; }
  &__order-total { color: var(--ink); }

  &__empty { text-align: center; padding: 60px 0; color: var(--muted); }
  &__shop {
    display: inline-block;
    margin-top: 16px;
    padding: 12px 32px;
    border: 1px solid var(--gold);
    color: var(--gold);
    text-decoration: none;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    &:hover { background: var(--gold); color: #15120c; }
  }
}
</style>
