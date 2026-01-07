<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible" width="800px">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      v-loading="formLoading"
    >
      <!-- 基本信息 -->
      <el-divider content-position="left">基本信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="项目名称" prop="name">
            <el-input v-model="formData.name" placeholder="请输入项目名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="小说书名" prop="title">
            <el-input v-model="formData.title" placeholder="请输入小说书名" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-form-item label="一句话爆梗" prop="logline">
        <el-input 
          v-model="formData.logline" 
          placeholder="用一句话概括你的小说亮点，吸引读者点击"
          :rows="2"
          type="textarea"
          maxlength="100"
          show-word-limit
        />
      </el-form-item>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="小说类型" prop="genre">
            <el-select v-model="formData.genre" placeholder="请选择类型" clearable>
              <el-option label="男频" value="男频" />
              <el-option label="女频" value="女频" />
              <el-option label="耽美" value="耽美" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="小说子类型" prop="subGenre">
            <el-select v-model="formData.subGenre" placeholder="请选择子类型" clearable>
              <el-option label="玄幻" value="玄幻" />
              <el-option label="都市" value="都市" />
              <el-option label="科幻" value="科幻" />
              <el-option label="悬疑" value="悬疑" />
              <el-option label="言情" value="言情" />
              <el-option label="历史" value="历史" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="叙事视角" prop="narrativePerspective">
            <el-select v-model="formData.narrativePerspective" placeholder="请选择视角" clearable>
              <el-option label="第一人称" value="第一人称" />
              <el-option label="第三人称" value="第三人称" />
              <el-option label="全知视角" value="全知视角" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-form-item label="小说简介" prop="description">
        <el-input 
          v-model="formData.description" 
          placeholder="详细描述你的小说内容、亮点和受众"
          :rows="4"
          type="textarea"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      
      <!-- 创作设置 -->
      <el-divider content-position="left">创作设置</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="目标字数" prop="targetWords">
            <el-input-number v-model="formData.targetWords" :min="10000" :step="10000" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="总章节数" prop="totalChapters">
            <el-input-number v-model="formData.totalChapters" :min="1" :step="1" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="当前字数" prop="currentWords">
            <el-input-number v-model="formData.currentWords" :min="0" :step="1000" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="创作状态" prop="status">
            <el-select v-model="formData.status" placeholder="请选择状态">
              <el-option label="进行中" :value="1" />
              <el-option label="已完成" :value="2" />
              <el-option label="暂停" :value="3" />
              <el-option label="已发布" :value="4" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创作风格" prop="writingStyle">
            <el-select v-model="formData.writingStyle" placeholder="请选择风格" clearable>
              <el-option label="幽默轻松" value="幽默" />
              <el-option label="严肃正经" value="严肃" />
              <el-option label="热血激情" value="热血" />
              <el-option label="悲伤感人" value="感人" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="内容分级" prop="contentRating">
            <el-select v-model="formData.contentRating" placeholder="请选择分级" clearable>
              <el-option label="普通" value="普通" />
              <el-option label="成人" value="成人" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 时间设置 -->
      <el-divider content-position="left">时间设置</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="开始创作时间" prop="startTime">
            <el-date-picker 
              v-model="formData.startTime" 
              type="datetime" 
              placeholder="选择开始时间"
              value-format="YYYY-MM-DD HH:mm:ss"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="预计完成时间" prop="estimatedEndTime">
            <el-date-picker 
              v-model="formData.estimatedEndTime" 
              type="datetime" 
              placeholder="选择预计完成时间"
              value-format="YYYY-MM-DD HH:mm:ss"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="AI模型" prop="aiModel">
            <el-select v-model="formData.aiModel" placeholder="请选择AI模型" clearable>
              <el-option label="GPT-4" value="gpt-4" />
              <el-option label="Claude 3" value="claude-3" />
              <el-option label="文心一言" value="ernie" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 发布信息 -->
      <el-divider content-position="left">发布信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="发布平台" prop="publishPlatform">
            <el-input v-model="formData.publishPlatform" placeholder="请输入发布平台" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="发布链接" prop="publishUrl">
            <el-input v-model="formData.publishUrl" placeholder="请输入发布链接" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="实际完成时间" prop="actualEndTime">
            <el-date-picker 
              v-model="formData.actualEndTime" 
              type="datetime" 
              placeholder="选择实际完成时间"
              value-format="YYYY-MM-DD HH:mm:ss"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="当前章节" prop="currentChapter">
            <el-input-number v-model="formData.currentChapter" :min="0" :step="1" />
          </el-form-item>
        </el-col>
      </el-row>
      
    </el-form>
    
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ProjectApi, Project } from '@/api/novel/project'

/** 小说项目 表单 */
defineOptions({ name: 'ProjectForm' })

const { t } = useI18n()
const message = useMessage()

const dialogVisible = ref(false)
const dialogTitle = ref('')
const formLoading = ref(false)
const formType = ref('')
const formData = ref({
  id: undefined,
  name: undefined,
  title: undefined,
  logline: undefined,
  genre: undefined,
  subGenre: undefined,
  description: undefined,
  narrativePerspective: undefined,
  targetWords: undefined,
  currentWords: undefined,
  status: undefined,
  currentChapter: undefined,
  totalChapters: undefined,
  writingStyle: undefined,
  contentRating: undefined,
  aiModel: undefined,
  startTime: undefined,
  estimatedEndTime: undefined,
  actualEndTime: undefined,
  publishPlatform: undefined,
  publishUrl: undefined
})

const formRules = reactive({
  name: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  genre: [{ required: true, message: '小说类型不能为空', trigger: 'change' }],
  targetWords: [{ required: true, message: '目标字数不能为空', trigger: 'blur' }],
  currentWords: [{ required: true, message: '当前字数不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '创作状态不能为空', trigger: 'change' }]
})

const formRef = ref()

const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  if (id) {
    formLoading.value = true
    try {
      formData.value = await ProjectApi.getProject(id)
    } finally {
      formLoading.value = false
    }
  }
}

defineExpose({ open })

const emit = defineEmits(['success'])

const submitForm = async () => {
  await formRef.value.validate()
  formLoading.value = true
  try {
    const data = formData.value as unknown as Project
    if (formType.value === 'create') {
      await ProjectApi.createProject(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectApi.updateProject(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    emit('success')
  } finally {
    formLoading.value = false
  }
}

const resetForm = () => {
  formData.value = {
    id: undefined,
    name: undefined,
    title: undefined,
    logline: undefined,
    genre: undefined,
    subGenre: undefined,
    description: undefined,
    narrativePerspective: undefined,
    targetWords: undefined,
    currentWords: undefined,
    status: undefined,
    currentChapter: undefined,
    totalChapters: undefined,
    writingStyle: undefined,
    contentRating: undefined,
    aiModel: undefined,
    startTime: undefined,
    estimatedEndTime: undefined,
    actualEndTime: undefined,
    publishPlatform: undefined,
    publishUrl: undefined
  }
  formRef.value?.resetFields()
}
</script>