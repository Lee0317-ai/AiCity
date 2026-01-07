<template>
  <div class="idea-generation">
    <el-card shadow="never" class="main-card">
      <!-- 页面标题 -->
      <template #header>
        <div class="card-header">
          <h2 class="title">创意生成</h2>
          <el-button type="primary" @click="handleSaveProject" :disabled="!canSave">
            <Icon icon="ep:save" class="mr-5px" /> 保存项目
          </el-button>
        </div>
      </template>

      <!-- 步骤指示器 -->
      <el-steps :active="currentStep" finish-status="success" align-center class="steps">
        <el-step title="AI对话激发" description="与AI多轮对话，激发创意" />
        <el-step title="主题生成" description="生成并选择主题" />
        <el-step title="类型选择" description="选择小说类型" />
        <el-step title="核心DNA" description="生成核心创意信息" />
      </el-steps>

      <!-- 主要内容区域 -->
      <div class="content-area">
        <!-- 步骤1: AI对话激发 -->
        <div v-if="currentStep === 0" class="step-content">
          <h3 class="step-title">AI对话激发</h3>
          <p class="step-description">与AI进行多轮对话，激发你的小说创意</p>
          
          <!-- AI对话组件 -->
          <div class="ai-chat-container">
            <AIConversation 
              ref="aiConversationRef"
              :guide-questions="guideQuestions"
              :is-loading="isAILoading"
              @send-message="handleSendMessage"
              @conversation-update="handleConversationUpdate"
            />
          </div>
        </div>

        <!-- 步骤2: 主题生成 -->
        <div v-else-if="currentStep === 1" class="step-content">
          <h3 class="step-title">主题生成</h3>
          <p class="step-description">AI根据你的想法生成主题建议</p>
          
          <div class="theme-generation">
            <ThemeGenerator 
              ref="themeGeneratorRef"
              :initial-themes="themeSuggestions"
              :initial-selected-theme="selectedTheme"
              :is-loading="isAILoading"
              @generate-themes="handleGenerateThemes"
              @select-theme="handleSelectTheme"
              @update-theme="handleUpdateTheme"
              @delete-theme="handleDeleteTheme"
            />
          </div>
        </div>

        <!-- 步骤3: 类型选择 -->
        <div v-else-if="currentStep === 2" class="step-content">
          <h3 class="step-title">小说类型选择</h3>
          <p class="step-description">选择你的小说类型</p>
          
          <div class="genre-selection">
            <GenreSelector 
              ref="genreSelectorRef"
              :initial-genres="genreOptions"
              :initial-selected-genres="selectedGenre ? [selectedGenre] : []"
              :allow-multiple="false"
              @select-genres="handleSelectGenres"
            />
          </div>
        </div>

        <!-- 步骤4: 核心DNA生成 -->
        <div v-else-if="currentStep === 3" class="step-content">
          <h3 class="step-title">核心DNA生成</h3>
          <p class="step-description">生成小说的核心创意信息</p>
          
          <div class="core-dna">
            <!-- 一句话梗概 -->
            <el-card shadow="never" class="dna-section">
              <template #header>
                <h4 class="section-title">一句话梗概</h4>
              </template>
              <div class="dna-content">
                <el-input
                  v-model="coreDNA.logline"
                  placeholder="AI生成的一句话梗概"
                  :rows="2"
                  type="textarea"
                />
                <el-button type="primary" @click="handleGenerateLogline" class="mt-2">
                  <Icon icon="ep:magic-stick" /> 生成梗概
                </el-button>
              </div>
            </el-card>

            <!-- 核心主题 -->
            <el-card shadow="never" class="dna-section">
              <template #header>
                <h4 class="section-title">核心主题</h4>
              </template>
              <div class="dna-content">
                <el-input
                  v-model="coreDNA.theme"
                  placeholder="故事的核心主题"
                  :rows="3"
                  type="textarea"
                />
              </div>
            </el-card>

            <!-- 核心冲突 -->
            <el-card shadow="never" class="dna-section">
              <template #header>
                <h4 class="section-title">核心冲突</h4>
              </template>
              <div class="dna-content">
                <el-input
                  v-model="coreDNA.conflict"
                  placeholder="故事的核心冲突"
                  :rows="3"
                  type="textarea"
                />
              </div>
            </el-card>

            <!-- 情感基调 -->
            <el-card shadow="never" class="dna-section">
              <template #header>
                <h4 class="section-title">情感基调</h4>
              </template>
              <div class="dna-content">
                <div class="emotional-tone">
                  <div class="tone-item" v-for="(value, key) in coreDNA.emotionalTones" :key="key">
                    <label>{{ getToneLabel(key) }}</label>
                    <el-slider v-model="coreDNA.emotionalTones[key]" :min="0" :max="100" show-input />
                  </div>
                </div>
              </div>
            </el-card>

            <!-- 生成完整DNA按钮 -->
            <div class="generate-full-dna">
              <el-button 
                type="primary" 
                size="large" 
                @click="handleGenerateCoreDNA" 
                :loading="isAILoading"
              >
                <Icon icon="ep:magic-stick" class="mr-5px" /> 生成完整核心DNA
              </el-button>
              <p class="generate-hint">AI将根据您之前的所有选择，生成完整的小说核心DNA</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 步骤导航按钮 -->
      <div class="step-nav">
        <el-button @click="handlePrevStep" :disabled="currentStep === 0">
          <Icon icon="ep:arrow-left" /> 上一步
        </el-button>
        <el-button 
          type="primary" 
          @click="handleNextStep" 
          :disabled="!canGoNext"
        >
          下一步 <Icon icon="ep:arrow-right" />
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import AIConversation from './components/AIConversation.vue'
import ThemeGenerator from './components/ThemeGenerator.vue'
import GenreSelector from './components/GenreSelector.vue'
import { IdeaGenerationApi } from '@/api/ai/novel/ideaGeneration'

/** 创意生成页面 */
defineOptions({ name: 'IdeaGeneration' })

const router = useRouter()

// 组件引用
const aiConversationRef = ref(null)
const themeGeneratorRef = ref(null)

// 状态管理
const currentStep = ref(0)
const isAILoading = ref(false)
const canSave = computed(() => {
  return currentStep.value === 3 && 
         selectedTheme.value && 
         selectedGenre.value && 
         coreDNA.value.theme && 
         coreDNA.value.logline
})

// 步骤导航控制
const canGoNext = computed(() => {
  switch (currentStep.value) {
    case 0: return conversationHistory.value.length > 0
    case 1: return selectedTheme.value !== null
    case 2: return selectedGenre.value !== null
    case 3: return true
    default: return false
  }
})

// 主题数据
const themeKeywords = ref('')
const themeSuggestions = ref([
  {
    id: '1',
    title: '星际迷航：新纪元',
    description: '在遥远的未来，人类与AI携手探索未知星系，却发现了一个能够改变时间线的神秘文明遗迹。',
    tags: ['科幻', '太空', 'AI', '时间旅行']
  },
  {
    id: '2',
    title: '魔法学院的秘密',
    description: '一个平凡少年发现自己拥有魔法天赋，进入魔法学院后，他逐渐揭开了学院隐藏的古老秘密。',
    tags: ['奇幻', '魔法', '校园', '冒险']
  },
  {
    id: '3',
    title: '都市夜行者',
    description: '一名普通上班族在夜晚化身为城市守护者，与隐藏在黑暗中的超自然力量战斗。',
    tags: ['都市', '超能力', '悬疑', '战斗']
  }
])
const selectedTheme = ref(null)

// 类型数据
const genreOptions = ref([
  {
    id: 'scifi',
    title: '科幻小说',
    description: '以科学技术为基础，探索未来可能性的文学作品',
    icon: 'ep:rocket',
    tags: ['太空', 'AI', '未来', '科技']
  },
  {
    id: 'fantasy',
    title: '奇幻小说',
    description: '包含魔法、神话生物和超自然元素的虚构故事',
    icon: 'ep:magic-stick',
    tags: ['魔法', '神话', '冒险', '史诗']
  },
  {
    id: 'mystery',
    title: '悬疑小说',
    description: '以解谜和推理为核心的紧张刺激故事',
    icon: 'ep:search',
    tags: ['推理', '神秘', '惊悚', '犯罪']
  },
  {
    id: 'romance',
    title: '言情小说',
    description: '以爱情关系为主要情节的情感故事',
    icon: 'ep:heart',
    tags: ['爱情', '情感', '关系', '成长']
  },
  {
    id: 'historical',
    title: '历史小说',
    description: '以特定历史时期为背景的虚构故事',
    icon: 'ep:notebook',
    tags: ['历史', '战争', '文化', '人物']
  },
  {
    id: 'action',
    title: '动作冒险',
    description: '充满刺激动作场面和冒险元素的故事',
    icon: 'ep:lightning',
    tags: ['动作', '冒险', '刺激', '英雄']
  }
])
const selectedGenre = ref(null)

// 核心DNA数据
const coreDNA = ref({
  logline: '',
  theme: '',
  conflict: '',
  emotionalTones: {
    hope: 50,
    excitement: 50,
    mystery: 50,
    tension: 50
  }
})

// AI对话数据
const conversationHistory = ref([])
const guideQuestions = ref([
  '我想写一个关于太空探索的故事',
  '我没有具体想法，能给我一些建议吗？',
  '如何创造一个吸引人的主角？',
  '怎样构建一个独特的世界观？'
])

// 情感基调标签映射
const getToneLabel = (key) => {
  const labels = {
    hope: '希望',
    excitement: '激动',
    mystery: '神秘',
    tension: '紧张'
  }
  return labels[key] || key
}

// 步骤导航方法
const handleNextStep = () => {
  if (canGoNext.value && currentStep.value < 3) {
    currentStep.value++
  }
}

const handlePrevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

// AI对话方法
const handleSendMessage = async (message) => {
  try {
    isAILoading.value = true
    
    // 构建AI请求数据
    const aiRequestData = {
      conversationHistory: conversationHistory.value,
      selectedTheme: selectedTheme.value,
      selectedGenre: selectedGenre.value,
      requestType: 'handle-conversation',
      keywords: message
    }
    
    // 调用AI API
    const response = await IdeaGenerationApi.handleConversation(aiRequestData)
    
    if (response.success && aiConversationRef.value) {
      aiConversationRef.value.addAIResponse(response.data)
    } else {
      Message.error(response.message || 'AI回复失败，请重试')
    }
    
    isAILoading.value = false
  } catch (error) {
    Message.error('AI回复失败，请重试')
    isAILoading.value = false
  }
}

// 对话更新处理
const handleConversationUpdate = (messages) => {
  conversationHistory.value = messages
}

// 主题生成和选择
const handleGenerateThemes = async (keywords) => {
  try {
    isAILoading.value = true
    themeKeywords.value = keywords || ''
    
    // 构建AI请求数据
    const aiRequestData = {
      conversationHistory: conversationHistory.value,
      selectedTheme: selectedTheme.value,
      selectedGenre: selectedGenre.value,
      requestType: 'generate-themes',
      keywords: keywords
    }
    
    // 调用AI API生成主题
    const response = await IdeaGenerationApi.generateThemes(aiRequestData)
    
    if (response.success) {
      // 添加生成的主题到列表
      const newThemes = response.data.map((theme, index) => ({
        id: Date.now().toString() + index,
        ...theme
      }))
      themeSuggestions.value = [...themeSuggestions.value, ...newThemes]
      Message.success('主题生成成功！')
    } else {
      Message.error(response.message || '主题生成失败，请重试')
    }
    
    isAILoading.value = false
  } catch (error) {
    Message.error('主题生成失败，请重试')
    isAILoading.value = false
  }
}

const handleSelectTheme = (theme) => {
  selectedTheme.value = theme
}

// 更新主题
const handleUpdateTheme = (updatedTheme) => {
  try {
    // 更新主题列表
    const index = themeSuggestions.value.findIndex(t => t.id === updatedTheme.id)
    if (index !== -1) {
      themeSuggestions.value[index] = updatedTheme
    }
    
    // 更新选中主题
    if (selectedTheme.value && selectedTheme.value.id === updatedTheme.id) {
      selectedTheme.value = updatedTheme
    }
    
    Message.success('主题更新成功！')
  } catch (error) {
    Message.error('主题更新失败，请重试')
  }
}

// 删除主题
const handleDeleteTheme = (themeId) => {
  try {
    // 从主题列表中删除
    themeSuggestions.value = themeSuggestions.value.filter(t => t.id !== themeId)
    
    // 如果删除的是选中的主题，取消选择
    if (selectedTheme.value && selectedTheme.value.id === themeId) {
      selectedTheme.value = null
    }
    
    Message.success('主题删除成功！')
  } catch (error) {
    Message.error('主题删除失败，请重试')
  }
}

// 类型选择
const handleSelectGenres = (genres) => {
  selectedGenre.value = genres[0] // 单选择模式下，取第一个选中的类型
}

// 核心DNA生成
const handleGenerateLogline = async () => {
  try {
    isAILoading.value = true
    
    // 构建AI请求数据，包含之前的所有选择信息
    const aiRequestData = {
      conversationHistory: conversationHistory.value,
      selectedTheme: selectedTheme.value,
      selectedGenre: selectedGenre.value,
      requestType: 'generate-logline'
    }
    
    // 调用AI API生成梗概
    const response = await IdeaGenerationApi.generateLogline(aiRequestData)
    
    if (response.success) {
      coreDNA.value.logline = response.data
      Message.success('梗概生成成功！')
    } else {
      Message.error(response.message || '梗概生成失败，请重试')
    }
    
    isAILoading.value = false
  } catch (error) {
    Message.error('梗概生成失败，请重试')
    isAILoading.value = false
  }
}

// 生成完整核心DNA
const handleGenerateCoreDNA = async () => {
  try {
    isAILoading.value = true
    
    // 构建AI请求数据，包含之前的所有选择信息
    const aiRequestData = {
      conversationHistory: conversationHistory.value,
      selectedTheme: selectedTheme.value,
      selectedGenre: selectedGenre.value,
      coreDNA: coreDNA.value,
      requestType: 'generate-full-dna'
    }
    
    // 调用AI API生成完整核心DNA
    const response = await IdeaGenerationApi.generateFullDNA(aiRequestData)
    
    if (response.success) {
      coreDNA.value = {
        ...coreDNA.value,
        ...response.data
      }
      Message.success('核心DNA生成成功！')
    } else {
      Message.error(response.message || '核心DNA生成失败，请重试')
    }
    
    isAILoading.value = false
  } catch (error) {
    Message.error('核心DNA生成失败，请重试')
    isAILoading.value = false
  }
}

// 保存项目
const handleSaveProject = () => {
  // 这里将保存项目到本地存储，并跳转到项目管理页面
  const projectData = {
    id: Date.now().toString(),
    name: selectedTheme.value.title,
    title: selectedTheme.value.title,
    logline: coreDNA.value.logline,
    genre: selectedGenre.value.title,
    subGenre: selectedGenre.value.tags[0],
    theme: coreDNA.value.theme,
    conflict: coreDNA.value.conflict,
    emotionalTones: coreDNA.value.emotionalTones,
    status: 1,
    currentWords: 0,
    targetWords: 80000,
    createdAt: new Date().toISOString(),
    conversationHistory: conversationHistory.value
  }
  
  // 保存到本地存储
  const projects = JSON.parse(localStorage.getItem('novelProjects') || '[]')
  projects.push(projectData)
  localStorage.setItem('novelProjects', JSON.stringify(projects))
  
  Message.success('项目保存成功！')
  router.push('/novel/project')
}

// 页面挂载时加载数据
onMounted(() => {
  // 从本地存储加载数据
  const savedData = localStorage.getItem('ideaGenerationData')
  if (savedData) {
    const data = JSON.parse(savedData)
    // 恢复状态
    currentStep.value = data.currentStep || 0
    conversationHistory.value = data.conversationHistory || []
    selectedTheme.value = data.selectedTheme || null
    selectedGenre.value = data.selectedGenre || null
    coreDNA.value = data.coreDNA || coreDNA.value
  }
})

// 监听状态变化，保存到本地存储
watch([currentStep, conversationHistory, selectedTheme, selectedGenre, coreDNA], () => {
  const saveData = {
    currentStep: currentStep.value,
    conversationHistory: conversationHistory.value,
    selectedTheme: selectedTheme.value,
    selectedGenre: selectedGenre.value,
    coreDNA: coreDNA.value
  }
  localStorage.setItem('ideaGenerationData', JSON.stringify(saveData))
}, { deep: true })
</script>

<style lang="scss" scoped>
.idea-generation {
  padding: 20px;
  background-color: #f5f7fa;
}

.main-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #303133;
}

.steps {
  margin: 30px 0;
  padding: 0 20px;
}

.content-area {
  min-height: 500px;
  padding: 20px;
}

.step-content {
  animation: fadeIn 0.3s ease-in-out;
}

.title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.step-description {
  font-size: 14px;
  color: #606266;
  margin-bottom: 20px;
}

/* AI对话样式 */
.ai-chat-container {
  display: flex;
  flex-direction: column;
  height: 500px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;
}

.chat-history {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #fafafa;
}

.chat-message {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}

.user-message {
  align-items: flex-end;
}

.ai-message {
  align-items: flex-start;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 5px;
  font-size: 12px;
}

.user-message .message-header {
  flex-direction: row-reverse;
}

.message-role {
  font-weight: 500;
  color: #409eff;
}

.user-message .message-role {
  color: #67c23a;
}

.message-time {
  color: #909399;
}

.message-content {
  max-width: 70%;
  padding: 10px 15px;
  border-radius: 18px;
  line-height: 1.5;
}

.ai-message .message-content {
  background-color: #fff;
  border: 1px solid #ebeef5;
  border-top-left-radius: 4px;
}

.user-message .message-content {
  background-color: #409eff;
  color: #fff;
  border-top-right-radius: 4px;
}

.guide-questions {
  padding: 20px;
  background-color: #ecf5ff;
  border-top: 1px solid #ebeef5;
}

.guide-title {
  font-size: 14px;
  font-weight: 500;
  color: #606266;
  margin-bottom: 15px;
}

.guide-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.chat-input-area {
  display: flex;
  gap: 10px;
  padding: 15px;
  background-color: #fff;
  border-top: 1px solid #ebeef5;
}

.chat-input-area :deep(.el-textarea) {
  flex: 1;
}

.send-button {
  align-self: flex-end;
  margin-bottom: 8px;
}

/* 主题生成样式 */
.theme-generation {
  padding: 20px 0;
}

.theme-input {
  margin-bottom: 30px;
}

.suggestions-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 20px;
}

.theme-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.theme-card {
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
  
  &.selected {
    border-color: #409eff;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
  }
}

.theme-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.theme-description {
  font-size: 14px;
  color: #606266;
  margin-bottom: 15px;
  line-height: 1.5;
}

.theme-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* 类型选择样式 */
.genre-selection {
  padding: 20px 0;
}

.genre-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.genre-card {
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
  
  &.selected {
    border-color: #409eff;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
  }
}

.genre-icon {
  font-size: 32px;
  color: #409eff;
  margin-bottom: 15px;
}

.genre-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.genre-description {
  font-size: 14px;
  color: #606266;
  margin-bottom: 15px;
  line-height: 1.5;
}

/* 核心DNA样式 */
.core-dna {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dna-section {
  border: 1px solid #ebeef5;
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.dna-content {
  padding: 20px;
}

.emotional-tone {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tone-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tone-item label {
  font-size: 14px;
  font-weight: 500;
  color: #606266;
}

/* 步骤导航样式 */
.step-nav {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

/* 生成完整DNA按钮样式 */
.generate-full-dna {
  text-align: center;
  margin-top: 30px;
  padding: 30px;
  background-color: #f0f9ff;
  border-radius: 8px;
  border: 1px dashed #91d5ff;
}

.generate-hint {
  margin: 15px 0 0 0;
  font-size: 14px;
  color: #66b1ff;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>