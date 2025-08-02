<template>
  <div class="absolute inset-0 pointer-events-none">
    <!-- 选中框 -->
    <div class="absolute top-1/2 left-2 right-2 transform -translate-y-1/2 h-12 border-2 border-yellow-400 rounded-lg pointer-events-none z-20 shadow-lg shadow-yellow-400/50">
      <!-- 直接显示选中的文字 -->
      <div v-if="selectedText" class="h-full flex items-center justify-center text-white font-medium text-base bg-yellow-400 bg-opacity-20 rounded-lg">
        {{ selectedText }}
      </div>
    </div>
    <!-- 左侧三角形指示器 -->
    <div class="absolute top-1/2 left-2 transform -translate-y-1/2 w-0 h-0 border-l-6 border-r-0 border-t-4 border-b-4 border-l-yellow-400 border-r-transparent border-t-transparent border-b-transparent pointer-events-none z-20"></div>
    <!-- 右侧三角形指示器 -->
    <div class="absolute top-1/2 right-2 transform -translate-y-1/2 w-0 h-0 border-l-0 border-r-6 border-t-4 border-b-4 border-l-transparent border-r-yellow-400 border-t-transparent border-b-transparent pointer-events-none z-20"></div>
  </div>
</template>

<script setup>
// 接收选中的文字
const props = defineProps({
  selectedText: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
/* 选中框发光效果 */
@keyframes glow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(251, 191, 36, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(251, 191, 36, 0.8), 0 0 30px rgba(251, 191, 36, 0.6);
  }
}

.shadow-yellow-400\/50 {
  animation: glow 2s ease-in-out infinite;
}
</style> 