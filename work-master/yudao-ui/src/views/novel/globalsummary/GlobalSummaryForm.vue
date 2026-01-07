<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="项目ID" prop="projectId">
        <el-input v-model="formData.projectId" placeholder="请输入项目ID" />
      </el-form-item>
      <el-form-item label="摘要内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="当前章节" prop="currentChapter">
        <el-input v-model="formData.currentChapter" placeholder="请输入当前章节" />
      </el-form-item>
      <el-form-item label="故事进度（百分比）" prop="storyProgress">
        <el-input v-model="formData.storyProgress" placeholder="请输入故事进度（百分比）" />
      </el-form-item>
      <el-form-item label="核心情节线，JSON格式" prop="corePlotlines">
        <el-input v-model="formData.corePlotlines" placeholder="请输入核心情节线，JSON格式" />
      </el-form-item>
      <el-form-item label="角色弧线，JSON格式" prop="characterArcs">
        <el-input v-model="formData.characterArcs" placeholder="请输入角色弧线，JSON格式" />
      </el-form-item>
      <el-form-item label="未解决冲突，JSON格式" prop="unresolvedConflicts">
        <el-input v-model="formData.unresolvedConflicts" placeholder="请输入未解决冲突，JSON格式" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { GlobalSummaryApi, GlobalSummary } from '@/api/novel/globalsummary'

/** 全局摘要 表单 */
defineOptions({ name: 'GlobalSummaryForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  content: undefined,
  currentChapter: undefined,
  storyProgress: undefined,
  corePlotlines: undefined,
  characterArcs: undefined,
  unresolvedConflicts: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '摘要内容不能为空', trigger: 'blur' }],
  currentChapter: [{ required: true, message: '当前章节不能为空', trigger: 'blur' }],
  storyProgress: [{ required: true, message: '故事进度（百分比）不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await GlobalSummaryApi.getGlobalSummary(id)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  await formRef.value.validate()
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as GlobalSummary
    if (formType.value === 'create') {
      await GlobalSummaryApi.createGlobalSummary(data)
      message.success(t('common.createSuccess'))
    } else {
      await GlobalSummaryApi.updateGlobalSummary(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    projectId: undefined,
    content: undefined,
    currentChapter: undefined,
    storyProgress: undefined,
    corePlotlines: undefined,
    characterArcs: undefined,
    unresolvedConflicts: undefined
  }
  formRef.value?.resetFields()
}
</script>