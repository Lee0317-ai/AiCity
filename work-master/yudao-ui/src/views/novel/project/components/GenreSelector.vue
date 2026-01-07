<template>
  <div class="genre-selector">
    <!-- 类型选择说明 -->
    <div class="selector-header">
      <h3 class="selector-title">小说类型选择</h3>
      <p class="selector-description">选择适合你小说的类型</p>
    </div>
    
    <!-- 类型网格 -->
    <div class="genre-grid">
      <el-card 
        v-for="genre in genres" 
        :key="genre.id"
        class="genre-card"
        :class="{ selected: isGenreSelected(genre.id) }"
        @click="handleSelectGenre(genre)"
        shadow="hover"
      >
        <div class="genre-content">
          <div class="genre-icon">
            <el-icon>
              <component :is="genre.icon" />
            </el-icon>
          </div>
          <h4 class="genre-title">{{ genre.title }}</h4>
          <p class="genre-description">{{ genre.description }}</p>
          <div class="genre-tags">
            <el-tag 
              v-for="tag in genre.tags" 
              :key="tag"
              size="small"
              effect="light"
            >
              {{ tag }}
            </el-tag>
          </div>
          <div class="genre-checkbox">
            <el-checkbox 
              v-model="selectedGenresIds" 
              :label="genre.id"
              @change="(checked) => handleCheckboxChange(checked, genre)"
            />
          </div>
        </div>
      </el-card>
    </div>
    
    <!-- 已选择类型 -->
    <div v-if="selectedGenres.length > 0" class="selected-genres-section">
      <el-card shadow="never" class="selected-genres-card">
        <div class="selected-genres-header">
          <h4 class="selected-genres-title">已选择类型</h4>
          <span class="selected-count">({{ selectedGenres.length }}个)</span>
        </div>
        <div class="selected-genres-list">
          <el-tag
            v-for="genre in selectedGenres"
            :key="genre.id"
            class="selected-genre-tag"
            closable
            @close="handleRemoveSelectedGenre(genre)"
            effect="light"
          >
            {{ genre.title }}
          </el-tag>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Message } from '@arco-design/web-vue'

// 定义组件属性
const props = defineProps<{
  initialGenres?: Array<{
    id: string
    title: string
    description: string
    icon: string
    tags: string[]
  }>
  initialSelectedGenres?: Array<{
    id: string
    title: string
    description: string
    icon: string
    tags: string[]
  }>
  allowMultiple?: boolean
}>()

// 定义事件
const emit = defineEmits<{
  (e: 'selectGenres', genres: Array<any>): void
}>()

// 组件状态
const selectedGenresIds = ref<string[]>([])
const genres = ref(props.initialGenres || [])
const allowMultiple = ref(props.allowMultiple || false)

// 已选择的类型列表
const selectedGenres = computed(() => {
  return genres.value.filter(genre => selectedGenresIds.value.includes(genre.id))
})

// 监听初始类型变化
watch(() => props.initialGenres, (newGenres) => {
  if (newGenres) {
    genres.value = newGenres
  }
}, { deep: true })

// 监听初始选中类型变化
watch(() => props.initialSelectedGenres, (newSelectedGenres) => {
  if (newSelectedGenres) {
    selectedGenresIds.value = newSelectedGenres.map(genre => genre.id)
    emit('selectGenres', newSelectedGenres)
  }
}, { deep: true })

// 检查类型是否被选中
const isGenreSelected = (genreId: string) => {
  return selectedGenresIds.value.includes(genreId)
}

// 选择类型
const handleSelectGenre = (genre: any) => {
  if (allowMultiple.value) {
    // 允许多选
    const index = selectedGenresIds.value.indexOf(genre.id)
    if (index === -1) {
      selectedGenresIds.value.push(genre.id)
    } else {
      selectedGenresIds.value.splice(index, 1)
    }
  } else {
    // 单选
    selectedGenresIds.value = [genre.id]
  }
  
  emit('selectGenres', selectedGenres.value)
}

// 处理复选框变化
const handleCheckboxChange = (checked: boolean, genre: any) => {
  if (checked && !selectedGenresIds.value.includes(genre.id)) {
    if (!allowMultiple.value) {
      selectedGenresIds.value = [genre.id]
    } else {
      selectedGenresIds.value.push(genre.id)
    }
  } else if (!checked) {
    const index = selectedGenresIds.value.indexOf(genre.id)
    if (index !== -1) {
      selectedGenresIds.value.splice(index, 1)
    }
  }
  
  emit('selectGenres', selectedGenres.value)
}

// 移除已选择的类型
const handleRemoveSelectedGenre = (genre: any) => {
  const index = selectedGenresIds.value.indexOf(genre.id)
  if (index !== -1) {
    selectedGenresIds.value.splice(index, 1)
    emit('selectGenres', selectedGenres.value)
  }
}

// 暴露方法给父组件
defineExpose({
  getSelectedGenres: () => selectedGenres.value,
  clearSelection: () => {
    selectedGenresIds.value = []
    emit('selectGenres', [])
  }
})
</script>

<style lang="scss" scoped>
.genre-selector {
  padding: 20px 0;
}

.selector-header {
  margin-bottom: 30px;
}

.selector-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 10px 0;
}

.selector-description {
  font-size: 14px;
  color: #606266;
  margin: 0;
}

.genre-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.genre-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #ebeef5;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
  
  &.selected {
    border-color: #409eff;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
    background-color: #ecf5ff;
  }
}

.genre-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px;
  position: relative;
}

.genre-icon {
  font-size: 32px;
  color: #409eff;
  margin-bottom: 15px;
  transition: all 0.3s ease;
  
  .genre-card.selected & {
    color: #337ecc;
  }
}

.genre-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 10px 0;
}

.genre-description {
  font-size: 14px;
  color: #606266;
  margin: 0 0 15px 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 40px;
}

.genre-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
  justify-content: center;
}

.genre-checkbox {
  position: absolute;
  top: 15px;
  right: 15px;
}

.selected-genres-section {
  margin-top: 30px;
}

.selected-genres-card {
  border: 1px solid #ebeef5;
}

.selected-genres-header {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.selected-genres-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.selected-count {
  font-size: 14px;
  color: #606266;
  margin-left: 10px;
}

.selected-genres-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.selected-genre-tag {
  font-size: 14px;
  padding: 6px 12px;
  background-color: #ecf5ff;
  color: #409eff;
  border-color: #d9ecff;
}
</style>