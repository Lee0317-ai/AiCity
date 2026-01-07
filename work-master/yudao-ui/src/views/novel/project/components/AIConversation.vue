<template>
  <div class="ai-conversation">
    <!-- 对话历史 -->
    <div class="chat-history" ref="chatHistoryRef">
      <div 
        v-for="message in conversationHistory" 
        :key="message.id"
        class="chat-message"
        :class="message.role === 'user' ? 'user-message' : 'ai-message'"
      >
        <div class="message-header">
          <span class="message-role">{{ message.role === 'user' ? '我' : 'AI' }}</span>
          <span class="message-time">{{ message.timestamp }}</span>
        </div>
        <div class="message-content">{{ message.content }}</div>
      </div>
    </div>
    
    <!-- 引导问题 -->
    <div v-if="showGuideQuestions && conversationHistory.length === 0" class="guide-questions">
      <h4 class="guide-title">不知道写什么？试试这些问题：</h4>
      <div class="guide-buttons">
        <el-button 
          v-for="question in guideQuestions" 
          :key="question"
          size="small"
          @click="handleGuideQuestion(question)"
        >
          {{ question }}
        </el-button>
      </div>
    </div>
    
    <!-- 输入区域 -->
    <div class="chat-input-area">
      <el-input
        v-model="currentMessage"
        placeholder="输入你的想法或问题..."
        :rows="3"
        type="textarea"
        @keyup.enter.capture="handleSendMessage"
        :disabled="isLoading"
      />
      <el-button 
        type="primary" 
        @click="handleSendMessage"
        :disabled="!currentMessage.trim() || isLoading"
        class="send-button"
      >
        <el-icon v-if="isLoading" class="is-loading">
          <i-ep-loading />
        </el-icon>
        <el-icon v-else>
          <i-ep-send />
        </el-icon>
        <span v-if="isLoading"> 发送中...</span>
        <span v-else> 发送</span>
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Message } from '@arco-design/web-vue'

const { t } = useI18n()

// 定义组件属性
const props = defineProps<{
  initialMessages?: Array<{
    id: string
    role: 'user' | 'ai'
    content: string
    timestamp: string
  }>
  showGuideQuestions?: boolean
  guideQuestions?: string[]
  isLoading?: boolean
}>()

// 定义事件
const emit = defineEmits<{
  (e: 'sendMessage', message: string): void
  (e: 'conversationUpdate', messages: any[]): void
}>()

// 组件状态
const currentMessage = ref('')
const conversationHistory = ref(props.initialMessages || [])
const chatHistoryRef = ref<HTMLElement | null>(null)
const isLoading = ref(props.isLoading || false)
const showGuideQuestions = ref(props.showGuideQuestions || true)
const guideQuestions = ref(props.guideQuestions || [
  '我想写一个关于太空探索的故事',
  '我没有具体想法，能给我一些建议吗？',
  '如何创造一个吸引人的主角？',
  '怎样构建一个独特的世界观？'
])

// 监听props变化
watch(() => props.initialMessages, (newMessages) => {
  if (newMessages) {
    conversationHistory.value = newMessages
  }
}, { deep: true })

watch(() => props.isLoading, (newValue) => {
  isLoading.value = newValue || false
})

// 发送消息
const handleSendMessage = () => {
  if (!currentMessage.value.trim() || isLoading.value) return
  
  // 添加用户消息
  const userMessage = {
    id: Date.now().toString(),
    role: 'user' as const,
    content: currentMessage.value.trim(),
    timestamp: new Date().toLocaleString()
  }
  
  conversationHistory.value.push(userMessage)
  scrollToBottom()
  emit('conversationUpdate', conversationHistory.value)
  
  // 发送消息给父组件
  emit('sendMessage', currentMessage.value.trim())
  
  // 清空输入框
  currentMessage.value = ''
  showGuideQuestions.value = false
}

// 处理引导问题
const handleGuideQuestion = (question: string) => {
  currentMessage.value = question
  handleSendMessage()
}

// 滚动到底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (chatHistoryRef.value) {
      chatHistoryRef.value.scrollTop = chatHistoryRef.value.scrollHeight
    }
  }, 100)
}

// 添加AI回复
const addAIResponse = (content: string) => {
  const aiMessage = {
    id: (Date.now() + 1).toString(),
    role: 'ai' as const,
    content: content,
    timestamp: new Date().toLocaleString()
  }
  conversationHistory.value.push(aiMessage)
  scrollToBottom()
  emit('conversationUpdate', conversationHistory.value)
}

// 页面挂载时滚动到底部
onMounted(() => {
  scrollToBottom()
})

// 暴露方法给父组件
defineExpose({
  addAIResponse,
  setLoading: (loading: boolean) => {
    isLoading.value = loading
  },
  getConversationHistory: () => conversationHistory.value
})
</script>

<style lang="scss" scoped>
.ai-conversation {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fafafa;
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
  word-wrap: break-word;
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
</style>