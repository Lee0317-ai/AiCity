<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="章节ID" prop="chapterId">
        <el-input v-model="formData.chapterId" placeholder="请输入章节ID" />
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input v-model="formData.projectId" placeholder="请输入项目ID" />
      </el-form-item>
      <el-form-item label="摘要内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="关键词，逗号分隔" prop="keywords">
        <el-input v-model="formData.keywords" placeholder="请输入关键词，逗号分隔" />
      </el-form-item>
      <el-form-item label="核心事件，JSON格式" prop="coreEvents">
        <el-input v-model="formData.coreEvents" placeholder="请输入核心事件，JSON格式" />
      </el-form-item>
      <el-form-item label="角色变化，JSON格式" prop="characterChanges">
        <el-input v-model="formData.characterChanges" placeholder="请输入角色变化，JSON格式" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { SummaryApi, Summary } from '@/api/novel/summary'

/** 章节摘要 表单 */
defineOptions({ name: 'SummaryForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  chapterId: undefined,
  projectId: undefined,
  content: undefined,
  keywords: undefined,
  coreEvents: undefined,
  characterChanges: undefined
})
const formRules = reactive({
  chapterId: [{ required: true, message: '章节ID不能为空', trigger: 'blur' }],
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '摘要内容不能为空', trigger: 'blur' }]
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
      formData.value = await SummaryApi.getSummary(id)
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
    const data = formData.value as unknown as Summary
    if (formType.value === 'create') {
      await SummaryApi.createSummary(data)
      message.success(t('common.createSuccess'))
    } else {
      await SummaryApi.updateSummary(data)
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
    chapterId: undefined,
    projectId: undefined,
    content: undefined,
    keywords: undefined,
    coreEvents: undefined,
    characterChanges: undefined
  }
  formRef.value?.resetFields()
}
</script>