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
      <el-form-item label="关联蓝图ID" prop="blueprintId">
        <el-input v-model="formData.blueprintId" placeholder="请输入关联蓝图ID" />
      </el-form-item>
      <el-form-item label="章节编号" prop="chapterNumber">
        <el-input v-model="formData.chapterNumber" placeholder="请输入章节编号" />
      </el-form-item>
      <el-form-item label="章节标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入章节标题" />
      </el-form-item>
      <el-form-item label="章节内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="章节字数" prop="wordCount">
        <el-input v-model="formData.wordCount" placeholder="请输入章节字数" />
      </el-form-item>
      <el-form-item label="是否AI生成：1-是，0-否" prop="aiGenerated">
        <el-input v-model="formData.aiGenerated" placeholder="请输入是否AI生成：1-是，0-否" />
      </el-form-item>
      <el-form-item label="状态：1-草稿，2-已发布" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { ChapterApi, Chapter } from '@/api/novel/chapter'

/** 章节 表单 */
defineOptions({ name: 'ChapterForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  blueprintId: undefined,
  chapterNumber: undefined,
  title: undefined,
  content: undefined,
  wordCount: undefined,
  aiGenerated: undefined,
  status: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  chapterNumber: [{ required: true, message: '章节编号不能为空', trigger: 'blur' }],
  title: [{ required: true, message: '章节标题不能为空', trigger: 'blur' }],
  wordCount: [{ required: true, message: '章节字数不能为空', trigger: 'blur' }],
  aiGenerated: [{ required: true, message: '是否AI生成：1-是，0-否不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态：1-草稿，2-已发布不能为空', trigger: 'blur' }]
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
      formData.value = await ChapterApi.getChapter(id)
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
    const data = formData.value as unknown as Chapter
    if (formType.value === 'create') {
      await ChapterApi.createChapter(data)
      message.success(t('common.createSuccess'))
    } else {
      await ChapterApi.updateChapter(data)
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
    blueprintId: undefined,
    chapterNumber: undefined,
    title: undefined,
    content: undefined,
    wordCount: undefined,
    aiGenerated: undefined,
    status: undefined
  }
  formRef.value?.resetFields()
}
</script>