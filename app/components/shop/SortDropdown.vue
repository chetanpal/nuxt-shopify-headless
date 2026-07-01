<script setup lang="ts">
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const options = [
  { label: 'Featured', value: 'BEST_SELLING' },
  { label: 'Price: Low to High', value: 'PRICE_ASC' },
  { label: 'Price: High to Low', value: 'PRICE_DESC' },
  { label: 'Newest', value: 'CREATED_AT' },
  { label: 'Title: A-Z', value: 'TITLE' },
]
</script>

<template>
  <div class="sort">
    <label class="sort__label" for="sort-select">Sort by</label>
    <select
      id="sort-select"
      class="sort__select"
      :value="modelValue"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
  </div>
</template>

<style scoped lang="scss">
.sort {
  display: flex;
  align-items: center;
  gap: 10px;

  &__label {
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }

  &__select {
    background: var(--bg3);
    border: 1px solid var(--line2);
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 13px;
    padding: 8px 32px 8px 12px;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%239C948A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;

    &:focus {
      outline: none;
      border-color: var(--gold);
    }

    option {
      background: var(--bg3);
      color: var(--ink);
    }
  }
}
</style>
