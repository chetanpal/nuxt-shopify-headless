<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number
    message: string
  }
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="error-page">
    <div class="error-page__container">
      <span class="error-page__code">{{ error.statusCode }}</span>
      <h1 class="error-page__title">
        {{ error.statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong' }}
      </h1>
      <p class="error-page__message">{{ error.message }}</p>
      <button class="error-page__btn" @click="handleError">Back to Home</button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.error-page {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0c0b0a;
  color: #f2ede3;

  &__container {
    text-align: center;
    padding: 48px;
  }

  &__code {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(64px, 12vw, 120px);
    font-weight: 300;
    color: rgba(200, 168, 107, 0.3);
    line-height: 1;
  }

  &__title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 300;
    margin: 16px 0;
  }

  &__message {
    font-family: 'Jost', sans-serif;
    font-size: 15px;
    color: #9c948a;
    margin-bottom: 32px;
  }

  &__btn {
    padding: 14px 36px;
    background: transparent;
    border: 1px solid #c8a86b;
    color: #c8a86b;
    font-family: 'Jost', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: #c8a86b;
      color: #15120c;
    }
  }
}
</style>
