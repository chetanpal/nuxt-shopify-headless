<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { setPageMeta } = useSeo()
setPageMeta('Orders')

const authStore = useAuthStore()
</script>

<template>
  <div class="orders-page">
    <div class="orders-page__container">
      <Breadcrumb :items="[{ label: 'Home', path: '/' }, { label: 'Account', path: '/account' }, { label: 'Orders' }]" />
      <h1 class="orders-page__title">Order History</h1>
      <AccountTabs />

      <div v-if="authStore.orders.length" class="orders-page__list">
        <div v-for="order in authStore.orders" :key="order.id" class="orders-page__item">
          <div class="orders-page__row">
            <span class="orders-page__num">Order #{{ order.orderNumber }}</span>
            <span class="orders-page__date">{{ new Date(order.processedAt).toLocaleDateString() }}</span>
            <Badge :text="order.fulfillmentStatus || order.financialStatus" />
            <span class="orders-page__total">{{ formatCurrency(order.total, order.currencyCode) }}</span>
          </div>
          <div class="orders-page__items">
            <div v-for="(li, i) in order.lineItems" :key="i" class="orders-page__line">
              {{ li.title }} × {{ li.quantity }}
            </div>
          </div>
        </div>
      </div>
      <div v-else class="orders-page__empty">
        <p>You haven't placed any orders yet.</p>
        <NuxtLink to="/collections/all" class="orders-page__shop">Start Shopping</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.orders-page {
  padding: 32px 0 80px;

  &__container { max-width: var(--max-w); margin: 0 auto; padding: 0 var(--pad); }
  &__title { font-family: var(--font-display); font-size: clamp(32px, 4vw, 44px); font-weight: 300; color: var(--ink); margin: 20px 0 0; }

  &__item {
    border: 1px solid var(--line);
    padding: 24px;
    margin-bottom: 16px;
    max-width: 800px;
  }

  &__row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
  &__num { font-family: var(--font-body); font-size: 15px; color: var(--ink); font-weight: 500; }
  &__date { font-family: var(--font-body); font-size: 13px; color: var(--muted); }
  &__total { font-family: var(--font-body); font-size: 15px; color: var(--ink); margin-left: auto; }

  &__items { margin-top: 12px; }
  &__line { font-family: var(--font-body); font-size: 13px; color: var(--muted); padding: 4px 0; }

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
