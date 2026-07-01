<script setup lang="ts">
const props = defineProps<{
  modelValue: number
  min?: number
  max?: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const min = computed(() => props.min ?? 1)
const max = computed(() => props.max ?? 99)

function decrement() {
  if (props.modelValue > min.value) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increment() {
  if (props.modelValue < max.value) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="qty">
    <button class="qty__btn" :disabled="modelValue <= min" aria-label="Decrease quantity" @click="decrement">−</button>
    <span class="qty__val">{{ modelValue }}</span>
    <button class="qty__btn" :disabled="modelValue >= max" aria-label="Increase quantity" @click="increment">+</button>
  </div>
</template>

<style scoped lang="scss">
.qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line2);

  &__btn {
    width: 36px;
    height: 36px;
    background: transparent;
    border: none;
    color: var(--ink);
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;

    &:hover:not(:disabled) {
      background: rgba(200, 168, 107, 0.1);
    }

    &:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
  }

  &__val {
    width: 40px;
    text-align: center;
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--ink);
    border-left: 1px solid var(--line);
    border-right: 1px solid var(--line);
    line-height: 36px;
  }
}
</style>
