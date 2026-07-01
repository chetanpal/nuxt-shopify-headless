<script setup lang="ts">
const { toasts, dismiss } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-container" aria-live="polite" aria-atomic="false">
      <TransitionGroup name="toast" tag="div" class="toast-stack">
        <Toast
          v-for="toast in toasts"
          :key="toast.id"
          :id="toast.id"
          :message="toast.message"
          :type="toast.type"
          @dismiss="dismiss"
        />
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  pointer-events: none;
}

.toast-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-end;
}

// TransitionGroup transitions
:deep(.toast-enter-active) {
  transition:
    opacity 0.25s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

:deep(.toast-leave-active) {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

:deep(.toast-enter-from) {
  opacity: 0;
  transform: translateX(20px);
}

:deep(.toast-leave-to) {
  opacity: 0;
  transform: translateX(20px);
}

:deep(.toast-move) {
  transition: transform 0.2s ease;
}
</style>
