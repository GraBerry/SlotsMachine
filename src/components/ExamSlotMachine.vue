<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-8">
    <!-- 主容器 -->
    <div class="bg-white rounded-2xl shadow-xl p-8 max-w-5xl w-full">
      <!-- 标题区域 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          🎯 梁宁产品思维30讲 🎯
        </h1>
        <p class="text-2xl pt-3 text-red-400">摸底测试老虎机</p>
      </div>

      <!-- 老虎机滚动区域 -->
      <div class="flex justify-center mb-12 p-10">
        <div class="grid grid-cols-3 gap-10 max-w-4xl w-2/3">
          <!-- 技能类型列 -->
          <ScrollColumn
            title="题目板块"
            :items="skills"
            :offset="skillOffset"
            :is-spinning="isSpinning[0]"
            :selected-text="selectedSkill"
            type="skill"
          />

          <!-- 难度等级列 -->
          <ScrollColumn
            title="难度等级"
            :items="difficulties"
            :offset="difficultyOffset"
            :is-spinning="isSpinning[1]"
            :selected-text="selectedDifficulty"
            type="difficulty"
          />

          <!-- 题目编号列 -->
          <ScrollColumn
            title="题目编号"
            :items="sampleQuestions"
            :offset="questionOffset"
            :is-spinning="isSpinning[2]"
            :selected-text="selectedQuestion"
            type="question"
          />
        </div>
      </div>

      <!-- 控制按钮 -->
      <div class="text-center mb-12 pt-10">
        <button @click="startDraw" :disabled="isAnySpinning"
          class="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-lg rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg">
          <span v-if="!isAnySpinning" class="flex items-center gap-2">
            <span>🎲</span>
            <span>开始抽题</span>
          </span>
          <span v-else class="flex items-center gap-2">
            <span class="animate-spin">⏳</span>
            <span>抽题中...</span>
          </span>
        </button>
      </div>

      <!-- 弹窗 -->
      <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click="closeModal">
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center" @click.stop>
          <div class="text-6xl mb-4">🎉</div>
          <h2 class="text-2xl font-bold text-gray-800 mb-4">抽题完成</h2>
          <div class="text-xl text-blue-600 font-semibold mb-2">{{ currentQuestion?.questionId }}</div>
          <div class="text-gray-600 mb-6">{{ currentQuestion?.skill }} - {{ currentQuestion?.difficulty }}</div>
          <div class="text-center">
            <button @click="resetDraw"
              class="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-all duration-300">
              继续抽题
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ScrollColumn from './ScrollColumn.vue'
import {
  getSkillTypes,
  getDifficultyLevels,
  getQuestions,
  getRandomQuestion,
  getExamStats,
  examData
} from '../data/examData.js'

// 响应式数据
const isSpinning = ref([false, false, false])
const currentQuestion = ref(null)
const showModal = ref(false)
const examStats = ref({
  total: 0,
  bySkill: {}
})
const finalResult = ref({
  skill: '',
  difficulty: '',
  questionId: ''
})

// 滚动偏移量 - 让第一个项目居中在选中框中
const skillOffset = ref(-72) // h-24的中心是48px，项目高度48px，所以是 -48 + 24 = -24，再减去48px向下移动一行
const difficultyOffset = ref(-72)
const questionOffset = ref(-72)

// 基础数据
const baseSkills = getSkillTypes() || []
const baseDifficulties = ['简单', '普通', '困难']
// 从examData中获取所有题目ID
const allQuestions = []
Object.keys(examData).forEach(skill => {
  Object.keys(examData[skill]).forEach(difficulty => {
    Object.keys(examData[skill][difficulty]).forEach(questionId => {
      if (!allQuestions.includes(questionId)) {
        allQuestions.push(questionId)
      }
    })
  })
})
const baseQuestions = allQuestions

// 响应式显示数组 - 用于假动画
const skills = ref([...baseSkills])
const difficulties = ref([...baseDifficulties])
const sampleQuestions = ref([...baseQuestions])

// 选中框直接显示的文字
const selectedSkill = ref('')
const selectedDifficulty = ref('')
const selectedQuestion = ref('')

// 计算是否有任何列在旋转
const isAnySpinning = computed(() => isSpinning.value.some(spinning => spinning))

// 初始化
onMounted(() => {
  try {
    const stats = getExamStats()
    console.log('Exam stats loaded:', stats)
    examStats.value = stats
  } catch (error) {
    console.error('Error loading exam stats:', error)
    examStats.value = {
      total: 0,
      bySkill: {}
    }
  }
})

// 开始抽题
async function startDraw() {
  if (isAnySpinning.value) return

  // 重置状态
  currentQuestion.value = null
  finalResult.value = { skill: '', difficulty: '', questionId: '' }

  // 获取随机题目
  const randomQuestion = getRandomQuestion()

  // 依次开始旋转动画
  startSequentialAnimation(randomQuestion)
}

// 依次开始旋转动画
function startSequentialAnimation(randomQuestion) {
  // 第一列开始
  startColumnAnimation(0, randomQuestion, () => {
    // 第一列完成后，0.5秒后开始第二列
    setTimeout(() => {
      startColumnAnimation(1, randomQuestion, () => {
        // 第二列完成后，0.5秒后开始第三列
        setTimeout(() => {
          startColumnAnimation(2, randomQuestion, () => {
            // 所有列完成后，1.5秒后显示弹窗
            setTimeout(() => {
              currentQuestion.value = randomQuestion
              showModal.value = true
            }, 1500)
          })
        }, 500)
      })
    }, 500)
  })
}

// 单列动画
function startColumnAnimation(columnIndex, result, onComplete) {
  isSpinning.value[columnIndex] = true
  
  let animationId
  const animate = () => {
    if (!isSpinning.value[columnIndex]) return
    
    if (columnIndex === 0) {
      skillOffset.value -= 48 // 改为48px（h-12）
      if (skillOffset.value <= -48 * skills.value.length) {
        skillOffset.value = 0
      }
    } else if (columnIndex === 1) {
      difficultyOffset.value -= 48
      if (difficultyOffset.value <= -48 * difficulties.value.length) {
        difficultyOffset.value = 0
      }
    } else if (columnIndex === 2) {
      questionOffset.value -= 48
      if (questionOffset.value <= -48 * sampleQuestions.value.length) {
        questionOffset.value = 0
      }
    }
    
    animationId = setTimeout(animate, 100)
  }
  
  animate()
  
  // 1.5秒后停止这一列
  setTimeout(() => {
    stopColumnAnimation(columnIndex, result, onComplete)
  }, 1500)
}

// 停止单列动画 - 直接在选中框显示文字
function stopColumnAnimation(columnIndex, result, onComplete) {
  isSpinning.value[columnIndex] = false
  
  // 计算正确的偏移量，让选中的项目居中显示
  if (columnIndex === 0) {
    const skillIndex = skills.value.indexOf(result.skill)
    if (skillIndex !== -1) {
      // 计算偏移量：让选中的项目居中在选中框中
      // 选中框高度是48px(h-12)，项目高度是48px，所以选中框中心在24px位置
      // 要让选中项目居中，偏移量应该是 -(skillIndex * 48 + 24)
      // 由于当前显示在上半部分，需要向下移动一行，所以减去48px
      skillOffset.value = -(skillIndex * 48 + 24) - 48
    }
    selectedSkill.value = result.skill
    finalResult.value.skill = result.skill
    console.log(`Column ${columnIndex} (选中框显示) - ${result.skill}`)
  } else if (columnIndex === 1) {
    const difficultyIndex = difficulties.value.indexOf(result.difficulty)
    if (difficultyIndex !== -1) {
      // 计算偏移量：让选中的项目居中在选中框中
      // 由于当前显示在上半部分，需要向下移动一行，所以减去48px
      difficultyOffset.value = -(difficultyIndex * 48 + 24) - 48
    }
    selectedDifficulty.value = result.difficulty
    finalResult.value.difficulty = result.difficulty
    console.log(`Column ${columnIndex} (选中框显示) - ${result.difficulty}`)
  } else if (columnIndex === 2) {
    const questionIndex = sampleQuestions.value.indexOf(result.questionId)
    if (questionIndex !== -1) {
      // 计算偏移量：让选中的项目居中在选中框中
      // 由于当前显示在上半部分，需要向下移动一行，所以减去48px
      questionOffset.value = -(questionIndex * 48 + 24) - 48
    }
    selectedQuestion.value = result.questionId
    finalResult.value.questionId = result.questionId
    console.log(`Column ${columnIndex} (选中框显示) - ${result.questionId}`)
  }
  
  if (onComplete) {
    onComplete()
  }
}

// 重新抽题
function resetDraw() {
  currentQuestion.value = null
  showModal.value = false
  isSpinning.value = [false, false, false]
  finalResult.value = { skill: '', difficulty: '', questionId: '' }
  
  // 清空选中框显示的文字
  selectedSkill.value = ''
  selectedDifficulty.value = ''
  selectedQuestion.value = ''
  
  // 重置显示数组到原始状态
  skills.value = [...baseSkills]
  difficulties.value = [...baseDifficulties] 
  sampleQuestions.value = [...baseQuestions]
  
  // 重置偏移量到初始状态（第一个项目居中）
  skillOffset.value = -72
  difficultyOffset.value = -72
  questionOffset.value = -72
}

// 关闭结果弹窗
function closeModal() {
  showModal.value = false
}
</script>

<style scoped>
/* 主组件样式 - 已移至子组件 */
</style>