<template>
  <div class="theme-generator">
    <!-- 主题输入和生成按钮 -->
    <div class="theme-input-section">
      <el-input
        v-model="keywords"
        placeholder="输入关键词或想法，AI将为你生成相关主题"
        class="mb-4"
        clearable
      />
      <div class="action-buttons">
        <el-button 
          type="primary" 
          @click="handleGenerateThemes"
          :disabled="isLoading"
        >
          <el-icon v-if="isLoading" class="is-loading">
            <i-ep-loading />
          </el-icon>
          <el-icon v-else>
            <i-ep-magic-stick />
          </el-icon>
          <span v-if="isLoading"> 生成中...</span>
          <span v-else> 生成主题</span>
        </el-button>
        <el-button 
          @click="handleClearThemes"
          :disabled="!themes.length || isLoading"
        >
          <el-icon>
            <i-ep-delete />
          </el-icon>
          清空主题
        </el-button>
      </div>
    </div>
    
    <!-- 主题建议列表 -->
    <div class="theme-suggestions" v-if="themes.length > 0">
      <h4 class="suggestions-title">AI生成的主题建议</h4>
      <div class="theme-list">
        <el-card 
          v-for="theme in themes" 
          :key="theme.id"
          class="theme-card"
          :class="{ selected: selectedTheme?.id === theme.id }"
          @click="handleSelectTheme(theme)"
        >
          <h5 class="theme-title">{{ theme.title }}</h5>
          <p class="theme-description">{{ theme.description }}</p>
          <div class="theme-tags">
            <el-tag 
              v-for="tag in theme.tags" 
              :key="tag"
              size="small"
              effect="light"
            >
              {{ tag }}
            </el-tag>
          </div>
          <div class="theme-actions">
            <el-button 
              size="small"
              @click.stop="handleEditTheme(theme)"
            >
              <el-icon>
                <i-ep-edit />
              </el-icon>
              编辑
            </el-button>
            <el-button 
              size="small"
              type="danger"
              @click.stop="handleDeleteTheme(theme.id)"
            >
              <el-icon>
                <i-ep-delete />
              </el-icon>
              删除
            </el-button>
          </div>
        </el-card>
      </div>
    </div>
    
    <!-- 空状态 -->
    <el-empty v-else :description="'暂无主题建议，点击生成主题按钮开始'" class="empty-state">
      <el-button type="primary" @click="handleGenerateThemes" :disabled="isLoading">
        <el-icon>
          <i-ep-magic-stick />
        </el-icon>
        生成主题
      </el-button>
    </el-empty>
    
    <!-- 已选择主题 -->
    <div v-if="selectedTheme" class="selected-theme-section">
      <el-card shadow="never" class="selected-theme-card">
        <div class="selected-theme-content">
          <div class="selected-theme-info">
            <h4 class="selected-theme-title">已选择主题</h4>
            <h5 class="selected-theme-name">{{ selectedTheme.title }}</h5>
            <p class="selected-theme-description">{{ selectedTheme.description }}</p>
            <div class="selected-theme-tags">
              <el-tag 
                v-for="tag in selectedTheme.tags" 
                :key="tag"
                size="small"
                effect="light"
              >
                {{ tag }}
              </el-tag>
            </div>
          </div>
          <div class="selected-theme-actions">
            <el-button 
              @click="handleClearSelection"
            >
              <el-icon>
                <i-ep-delete />
              </el-icon>
              取消选择
            </el-button>
          </div>
        </div>
      </el-card>
    </div>
    
    <!-- 主题编辑弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="编辑主题"
      width="600px"
    >
      <el-form
        ref="formRef"
        :model="editingTheme"
        :rules="formRules"
        label-width="80px"
      >
        <el-form-item label="主题标题" prop="title">
          <el-input v-model="editingTheme.title" placeholder="请输入主题标题" />
        </el-form-item>
        <el-form-item label="主题描述" prop="description">
          <el-input
            v-model="editingTheme.description"
            placeholder="请输入主题描述"
            :rows="3"
            type="textarea"
          />
        </el-form-item>
        <el-form-item label="主题标签" prop="tags">
          <el-input
            v-model="tagsInput"
            placeholder="输入标签，用逗号分隔"
            @change="handleTagsInputChange"
          />
          <div class="tag-preview" v-if="editingTheme.tags.length > 0">
            <el-tag
              v-for="tag in editingTheme.tags"
              :key="tag"
              size="small"
              effect="light"
              closable
              @close="handleRemoveTag(tag)"
            >
              {{ tag }}
            </el-tag>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSaveTheme" :disabled="isSaving">
            <el-icon v-if="isSaving" class="is-loading">
              <i-ep-loading />
            </el-icon>
            <span v-if="isSaving"> 保存中...</span>
            <span v-else> 保存</span>
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Message, useMessage } from '@arco-design/web-vue'

// 定义组件属性
const props = defineProps<{
  initialThemes?: Array<{
    id: string
    title: string
    description: string
    tags: string[]
  }>
  initialSelectedTheme?: any
  isLoading?: boolean
}>()

// 消息实例
const message = useMessage()

// 定义事件
const emit = defineEmits<{
  (e: 'generateThemes', keywords: string): void
  (e: 'selectTheme', theme: any): void
  (e: 'updateTheme', theme: any): void
  (e: 'deleteTheme', themeId: string): void
}>()

// 组件状态
const keywords = ref('')
const themes = ref(props.initialThemes || [])
const selectedTheme = ref(props.initialSelectedTheme || null)
const isLoading = ref(props.isLoading || false)
const isSaving = ref(false)
const dialogVisible = ref(false)
const formRef = ref(null)

// 编辑主题表单
const editingTheme = ref({
  id: '',
  title: '',
  description: '',
  tags: []
})
const tagsInput = ref('')

// 表单规则
const formRules = {
  title: [{ required: true, message: '主题标题不能为空', trigger: 'blur' }],
  description: [{ required: true, message: '主题描述不能为空', trigger: 'blur' }],
  tags: [{ required: true, message: '至少需要一个标签', trigger: 'change' }]
}

// 监听外部主题变化
watch(() => props.initialThemes, (newThemes) => {
  if (newThemes) {
    themes.value = newThemes
  }
}, { deep: true })

// 监听外部选中主题变化
watch(() => props.initialSelectedTheme, (newSelectedTheme) => {
  if (newSelectedTheme) {
    selectedTheme.value = newSelectedTheme
  }
})

// 监听外部加载状态变化
watch(() => props.isLoading, (newLoading) => {
  isLoading.value = newLoading || false
})

// 生成主题
const handleGenerateThemes = () => {
  emit('generateThemes', keywords.value)
}

// 选择主题
const handleSelectTheme = (theme) => {
  selectedTheme.value = theme
  emit('selectTheme', theme)
}

// 编辑主题
const handleEditTheme = (theme) => {
  editingTheme.value = { ...theme }
  tagsInput.value = theme.tags.join(', ')
  dialogVisible.value = true
}

// 保存主题
const handleSaveTheme = async () => {
  try {
    if (formRef.value) {
      await formRef.value.validate()
      isSaving.value = true
      
      // 更新主题列表
      const index = themes.value.findIndex(t => t.id === editingTheme.value.id)
      if (index !== -1) {
        themes.value[index] = { ...editingTheme.value }
      } else {
        themes.value.push({ ...editingTheme.value })
      }
      
      // 更新选中主题
      if (selectedTheme.value && selectedTheme.value.id === editingTheme.value.id) {
        selectedTheme.value = { ...editingTheme.value }
      }
      
      emit('updateTheme', editingTheme.value)
      Message.success('主题保存成功')
      dialogVisible.value = false
    }
  } catch (error) {
    // 表单验证失败，会自动显示错误信息
  } finally {
    isSaving.value = false
  }
}

// 删除主题
const handleDeleteTheme = async (themeId) => {
  try {
    // 确认删除
    await message.confirm('确定要删除这个主题吗？', {
      title: '删除确认',
      type: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    
    // 从列表中删除
    themes.value = themes.value.filter(theme => theme.id !== themeId)
    
    // 如果删除的是选中的主题，取消选择
    if (selectedTheme.value && selectedTheme.value.id === themeId) {
      selectedTheme.value = null
      emit('selectTheme', null)
    }
    
    emit('deleteTheme', themeId)
    Message.success('主题删除成功')
  } catch (error) {
    // 取消删除，忽略错误
  }
}

// 清空主题
const handleClearThemes = async () => {
  try {
    // 确认清空
    await message.confirm('确定要清空所有主题吗？', {
      title: '清空确认',
      type: 'warning',
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    
    themes.value = []
    selectedTheme.value = null
    emit('selectTheme', null)
    Message.success('主题清空成功')
  } catch (error) {
    // 取消清空，忽略错误
  }
}

// 取消选择
const handleClearSelection = () => {
  selectedTheme.value = null
  emit('selectTheme', null)
}

// 处理标签输入变化
const handleTagsInputChange = () => {
  editingTheme.value.tags = tagsInput.value
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag)
}

// 移除标签
const handleRemoveTag = (tagToRemove) => {
  editingTheme.value.tags = editingTheme.value.tags.filter(tag => tag !== tagToRemove)
  tagsInput.value = editingTheme.value.tags.join(', ')
}

// 暴露方法给父组件
defineExpose({
  updateThemes: (newThemes) => {
    themes.value = newThemes
  },
  setSelectedTheme: (theme) => {
    selectedTheme.value = theme
  }
})
</script>

<style lang="scss" scoped>
.theme-generator {
  padding: 20px 0;
}

.theme-input-section {
  margin-bottom: 30px;
}

.action-buttons {
  display: flex;
  gap: 10px;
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
  border: 1px solid #ebeef5;
  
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
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.theme-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.theme-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.empty-state {
  margin: 50px 0;
}

.selected-theme-section {
  margin-top: 30px;
}

.selected-theme-card {
  border: 1px solid #ebeef5;
}

.selected-theme-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.selected-theme-info {
  flex: 1;
}

.selected-theme-title {
  font-size: 14px;
  color: #606266;
  margin-bottom: 5px;
}

.selected-theme-name {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 10px;
}

.selected-theme-description {
  font-size: 14px;
  color: #606266;
  margin-bottom: 15px;
  line-height: 1.5;
}

.selected-theme-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.selected-theme-actions {
  margin-left: 30px;
}

.tag-preview {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>