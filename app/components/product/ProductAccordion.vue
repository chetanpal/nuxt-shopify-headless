<script setup lang="ts">
const props = defineProps<{
  items: { title: string; content: string }[]
}>()

const openIndex = ref<number | null>(null)

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <div class="accordion">
    <div
      v-for="(item, i) in items"
      :key="item.title"
      class="accordion__item"
    >
      <button
        class="accordion__trigger"
        :aria-expanded="openIndex === i"
        @click="toggle(i)"
      >
        <span>{{ item.title }}</span>
        <span class="accordion__icon">{{ openIndex === i ? '−' : '+' }}</span>
      </button>
      <div class="accordion__panel" :class="{ 'accordion__panel--open': openIndex === i }">
        <div class="accordion__content" v-html="sanitizeHtml(item.content)" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.accordion {
  &__item {
    border-bottom: 1px solid var(--line);
  }

  &__trigger {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 0;
    background: none;
    border: none;
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 14px;
    letter-spacing: 0.04em;
    cursor: pointer;
    text-align: left;
    transition: color 0.2s ease;

    &:hover {
      color: var(--gold-soft);
    }
  }

  &__icon {
    font-size: 18px;
    color: var(--muted);
    flex-shrink: 0;
    margin-left: 16px;
  }

  &__panel {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s ease;

    &--open {
      max-height: 500px;
    }
  }

  &__content {
    padding: 0 0 18px;
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.7;
    color: var(--muted);
  }
}
</style>
