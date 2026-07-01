<script setup lang="ts">
const props = withDefaults(defineProps<{
  tint?: string
  vol?: string
  mark?: string
}>(), {
  tint: '#C8A86B',
  vol: '',
  mark: 'N',
})

const glowStyle = computed(() => ({
  background: `radial-gradient(ellipse at 50% 60%, ${props.tint}33 0%, transparent 70%)`,
}))

const filterStyle = computed(() => ({
  filter: `drop-shadow(0 4px 20px ${props.tint}22)`,
}))

const markStyle = computed(() => ({
  color: `${props.tint}b3`,
}))
</script>

<template>
  <div class="bottle-render">
    <div class="bottle-glow" :style="glowStyle" />
    <div class="bottle-wrap" :style="filterStyle">
      <div class="bottle-cap" />
      <div class="bottle-body">
        <div class="bottle-label">
          <span class="bottle-mark" :style="markStyle">{{ mark }}</span>
          <span v-if="vol" class="bottle-vol">{{ vol }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bottle-render {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bottle-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bottle-wrap {
  position: relative;
  width: 35%;
  height: 65%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.bottle-cap {
  width: 25%;
  // 8% of the container height — use relative value via aspect trick
  height: 12%;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(255, 255, 255, 0.05) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: none;
  border-radius: 2px 2px 0 0;
  box-shadow:
    0 -2px 8px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.bottle-body {
  width: 100%;
  flex: 1;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.02) 40%,
    rgba(0, 0, 0, 0.1) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 0 0 6px 6px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 20px 60px -10px rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;

  // Subtle highlight stripe on left edge
  &::before {
    content: '';
    position: absolute;
    left: 10%;
    top: 10%;
    bottom: 10%;
    width: 6%;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.06) 0%,
      rgba(255, 255, 255, 0.02) 100%
    );
    border-radius: 2px;
  }
}

.bottle-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  z-index: 1;
}

.bottle-mark {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.05em;
}

.bottle-vol {
  font-family: 'Jost', sans-serif;
  font-size: 8px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: rgba(255, 255, 255, 0.3);
}
</style>
