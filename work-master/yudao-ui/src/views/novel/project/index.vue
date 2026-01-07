<template>
  <div class="project-list">
    <!-- 搜索表单 -->
    <el-card shadow="never" class="search-card">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true" label-width="80px">
        <el-form-item label="项目名称" prop="name">
          <el-input v-model="queryParams.name" placeholder="请输入项目名称" clearable />
        </el-form-item>
        <el-form-item label="小说类型" prop="genre">
          <el-select v-model="queryParams.genre" placeholder="请选择类型" clearable>
            <el-option label="男频" value="男频" />
            <el-option label="女频" value="女频" />
          </el-select>
        </el-form-item>
        <el-form-item label="创作状态" prop="status">
          <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
            <el-option label="进行中" :value="1" />
            <el-option label="已完成" :value="2" />
            <el-option label="暂停" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">
            <Icon icon="ep:search" class="mr-5px" /> 搜索
          </el-button>
          <el-button @click="resetQuery">
            <Icon icon="ep:refresh" class="mr-5px" /> 重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 操作卡片 -->
    <el-card shadow="never" class="mt-10px">
      <template #header>
        <div class="card-header">
          <span>小说项目</span>
          <el-button type="primary" @click="handleAdd">
            <Icon icon="ep:plus" class="mr-5px" /> 新建项目
          </el-button>
        </div>
      </template>

      <!-- 项目卡片列表 -->
      <div class="project-grid">
        <el-card 
          v-for="project in projectList" 
          :key="project.id" 
          class="project-card" 
          shadow="hover"
          @click="handleDetail(project.id)"
        >
          <div class="project-header">
            <h3 class="project-title">{{ project.title || project.name }}</h3>
            <el-tag :type="getStatusType(project.status)">
              {{ getStatusText(project.status) }}
            </el-tag>
          </div>
          
          <p class="project-logline">{{ project.logline || '暂无爆梗' }}</p>
          
          <div class="project-meta">
            <span class="meta-item">
              <Icon icon="ep:notebook" /> {{ project.genre }} · {{ project.subGenre }}
            </span>
            <span class="meta-item">
              <Icon icon="ep:document" /> {{ project.currentChapter || 0 }}/{{ project.totalChapters || 0 }}章
            </span>
            <span class="meta-item ai-model" v-if="project.aiModel">
              <Icon icon="ep:cpu" /> {{ project.aiModel }}
            </span>
          </div>
          
          <el-progress 
            :percentage="calculateProgress(project)" 
            :stroke-width="6"
            class="project-progress"
          />
          
          <div class="project-footer">
            <div class="word-count">
              <span class="label">字数：</span>
              <span class="value">{{ formatNumber(project.currentWords || 0) }} / {{ formatNumber(project.targetWords || 0) }}</span>
            </div>
            <div class="publish-info" v-if="project.publishPlatform">
              <span class="label">发布：</span>
              <span class="value">{{ project.publishPlatform }}</span>
            </div>
            <div class="update-time">
              <span class="label">更新：</span>
              <span class="value">{{ formatTime(project.updateTime ||"") }}</span>
            </div>
          </div>
          
          <!-- 创作状态指示器 -->
          <div class="status-indicators">
            <el-tooltip content="核心DNA" placement="top">
              <span :class="['indicator', project.dnaStatus||0 >= 1 ? 'active' : '']">
                <Icon icon="ep:aim" />
              </span>
            </el-tooltip>
            <el-tooltip content="角色库" placement="top">
              <span :class="['indicator', project.characterStatus||0 >= 1 ? 'active' : '']">
                <Icon icon="ep:user" />
              </span>
            </el-tooltip>
            <el-tooltip content="世界观" placement="top">
              <span :class="['indicator', project.worldStatus||0 >= 1 ? 'active' : '']">
                <Icon icon="ep:monitor" />
              </span>
            </el-tooltip>
            <el-tooltip content="情节架构" placement="top">
              <span :class="['indicator', project.plotStatus||0 >= 1 ? 'active' : '']">
                <Icon icon="ep:connection" />
              </span>
            </el-tooltip>
            <el-tooltip content="章节蓝图" placement="top">
              <span :class="['indicator', project.blueprintStatus||0 >= 1 ? 'active' : '']">
                <Icon icon="ep:document-checked" />
              </span>
            </el-tooltip>
          </div>
        </el-card>
      </div>

      <!-- 空状态 -->
      <el-empty v-if="projectList.length === 0" description="暂无小说项目">
        <el-button type="primary" @click="handleAdd">创建第一个项目</el-button>
      </el-empty>

      <!-- 分页 -->
      <Pagination
        :total="total"
        v-model:page="queryParams.pageNo"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
    </el-card>

    <!-- 表单弹窗 -->
    <ProjectForm ref="formRef" @success="getList" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ProjectApi, Project } from '@/api/novel/project'
import ProjectForm from './ProjectForm.vue'

defineOptions({ name: 'ProjectList' })

const router = useRouter()
const queryFormRef = ref()
const formRef = ref()

const loading = ref(false)
const total = ref(0)
const projectList = ref<Project[]>([])

const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  name: undefined,
  genre: undefined,
  status: undefined
})

const getList = async () => {
  loading.value = true
  try {
    const data = await ProjectApi.getProjectPage(queryParams)
    projectList.value = data.list
    total.value = data.total
  } finally {
    loading.value = false
  }
}

const handleQuery = () => {
  queryParams.pageNo = 1
  getList()
}

const resetQuery = () => {
  queryFormRef.value?.resetFields()
  handleQuery()
}

const handleAdd = () => {
  // 跳转到创意生成页面
  router.push('/novel/project/idea-generation')
}

const handleDetail = (id: number) => {
  router.push(`/novel/project/detail/${id}`)
}

const getStatusType = (status: number) => {
  const map = { 1: 'primary', 2: 'success', 3: 'warning', 4: 'info' }
  return map[status] || 'info'
}

const getStatusText = (status: number) => {
  const map = { 1: '进行中', 2: '已完成', 3: '暂停', 4: '已发布' }
  return map[status] || '未知'
}

const calculateProgress = (project: Project) => {
  if (!project.targetWords || project.targetWords === 0) return 0
  return Math.min(100, Math.round(((project.currentWords || 0) / project.targetWords) * 100))
}

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const formatTime = (time: string) => {
  if (!time) return ''
  const date = new Date(time)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  if (diff < 604800000) return Math.floor(diff / 86400000) + '天前'
  
  return time.substring(0, 10)
}

onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.project-list {
  padding: 20px;
}

.search-card {
  margin-bottom: 10px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding: 10px 0;
}

.project-card {
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.project-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.project-logline {
  font-size: 14px;
  color: #909399;
  margin: 10px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 40px;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 10px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #606266;
}

.meta-item.ai-model {
  background-color: #ecf5ff;
  color: #409eff;
  padding: 2px 8px;
  border-radius: 10px;
  margin-top: 5px;
}

.project-progress {
  margin: 10px 0;
}

.project-footer {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  color: #909399;
  margin-top: 10px;
}

.project-footer > div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.project-footer .label {
  color: #909399;
  font-weight: normal;
}

.project-footer .value {
  color: #606266;
  font-weight: 500;
}

.status-indicators {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #ebeef5;
}

.indicator {
  color: #dcdfe6;
  font-size: 16px;
  transition: color 0.3s;
  
  &.active {
    color: #409eff;
  }
}
</style>
