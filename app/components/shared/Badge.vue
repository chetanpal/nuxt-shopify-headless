<script setup lang="ts">
withDefaults(defineProps<{
  text: string
  variant?: 'new' | 'sale' | 'limited'
}>(), {
  variant: 'new',
})
</script>

<template>
  <span class="badge" :class="`badge--${variant}`">{{ text }}</span>
</template>

<style scoped lang="scss">
.badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 999px;
  font-family: 'Jost', sans-serif;
  font-size: 9.5px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  line-height: 1;
  white-space: nowrap;

  // Default / new variant
  background: rgba(200, 168, 107, 0.16);
  border: 1px solid rgba(200, 168, 107, 0.4);
  color: var(--gold-soft);

  &--sale {
    background: rgba(204, 68, 85, 0.14);
    border-color: rgba(204, 68, 85, 0.35);
    color: #e07080;
  }

  &--limited {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.55);
  }
}
</style>
