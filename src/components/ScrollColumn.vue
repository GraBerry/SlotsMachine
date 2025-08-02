<template>
  <div class="bg-gray-800 rounded-xl border-2 border-gray-300 overflow-hidden shadow-lg">
    <!-- 标题 -->
    <div class="text-white text-center py-2 font-semibold text-sm" :class="headerClass">
      {{ title }}
    </div>

    <!-- 滚动内容区域 - 缩小到只显示中间一行和上下半行 -->
    <div class="relative h-24 overflow-hidden">
      <div class="absolute w-full transition-transform duration-1000 ease-out"
        :style="{ transform: `translateY(${offset}px)` }" :class="{ 'animate-spin-fast': isSpinning }">
        <div v-for="(item, index) in extendedItems" :key="`${type}-${index}`"
          class="h-12 flex items-center justify-center text-white font-medium text-base border-b border-gray-600 bg-gray-700 hover:bg-gray-600 transition-all">
          {{ item }}
        </div>
      </div>
      <!-- 选中框组件 -->
      <SelectionBox :selected-text="selectedText" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import SelectionBox from './SelectionBox.vue'

// Props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  items: {
    type: Array,
    required: true
  },
  offset: {
    type: Number,
    required: true
  },
  isSpinning: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    required: true
  },
  selectedText: {
    type: String,
    default: ''
  }
})

// 计算属性
const headerClass = computed(() => {
  const colorMap = {
    'skill': 'bg-blue-500',
    'difficulty': 'bg-green-500',
    'question': 'bg-purple-500'
  }
  return colorMap[props.type] || 'bg-gray-500'
})

// 扩展数组用于滚动效果
const extendedItems = computed(() => {
  const base = props.items || []
  return [...base, ...base, ...base, ...base, ...base]
})
</script>

<style scoped>
@keyframes spin-fast {
  from {
    transform: translateY(0px);
  }

  to {
    transform: translateY(-48px);
  }
}

.animate-spin-fast {
  animation: spin-fast 0.1s linear infinite;
}

/* 确保滚动平滑 */
.transition-transform {
  transition: transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
</style>