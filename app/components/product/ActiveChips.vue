<script setup lang="ts">
const props = defineProps<{
  actives: string
}>()

const chips = computed(() =>
  props.actives.split('·').map(s => s.trim()).filter(Boolean)
)
</script>

<template>
  <div class="actives">
    <span v-for="chip in chips" :key="chip" class="actives__chip">{{ chip }}</span>
  </div>
</template>

<style scoped lang="scss">
.actives {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  &__chip {
    font-family: var(--font-body);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--gold-soft);
    background: rgba(200, 168, 107, 0.08);
    border: 1px solid rgba(200, 168, 107, 0.2);
    padding: 5px 12px;
  }
}
</style>
