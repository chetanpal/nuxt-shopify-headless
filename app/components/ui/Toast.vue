<script setup lang="ts">
const props = defineProps<{
  message: string
  type: 'success' | 'error' | 'info'
  id: number
}>()

const emit = defineEmits<{
  dismiss: [id: number]
}>()

const borderColor = computed(() => {
  switch (props.type) {
    case 'success': return '#C8A86B'
    case 'error':   return '#CC4455'
    case 'info':    return '#6AABB8'
  }
})

const borderStyle = computed(() => ({
  borderLeftColor: borderColor.value,
}))
</script>

<template>
  <div class="toast" :style="borderStyle" role="alert">
    <span class="toast__message">{{ message }}</span>
    <button
      class="toast__dismiss"
      aria-label="Dismiss notification"
      @click="emit('dismiss', id)"
    >
      &#x2715;
    </button>
  </div>
</template>

<style scoped lang="scss">
.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 280px;
  max-width: 380px;
  padding: 13px 14px 13px 16px;
  background: var(--bg3);
  border-radius: 4px;
  border-left: 3px solid transparent;
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.5),
    0 1px 4px rgba(0, 0, 0, 0.3);
  pointer-events: all;
}

.toast__message {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.45;
  color: var(--ink);
  flex: 1;
}

.toast__dismiss {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.35);
  font-size: 11px;
  line-height: 1;
  padding: 0;
  transition: color 0.15s ease;

  &:hover {
    color: var(--ink);
  }
}
</style>
