<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入项目名称" />
      </el-form-item>
      <el-form-item label="小说书名" prop="title">
        <el-input v-model="formData.title" placeholder="请输入小说书名" />
      </el-form-item>
      <el-form-item label="一句话爆梗" prop="logline">
        <el-input v-model="formData.logline" placeholder="请输入一句话爆梗" />
      </el-form-item>
      <el-form-item label="小说类型" prop="genre">
        <el-input v-model="formData.genre" placeholder="请输入小说类型" />
      </el-form-item>
      <el-form-item label="状态：1-进行中，2-已完成，3-暂停" prop="status">
        <el-radio-group v-model="formData.status">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="目标字数" prop="targetWords">
        <el-input v-model="formData.targetWords" placeholder="请输入目标字数" />
      </el-form-item>
      <el-form-item label="当前字数" prop="currentWords">
        <el-input v-model="formData.currentWords" placeholder="请输入当前字数" />
      </el-form-item>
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

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  name: undefined,
  title: undefined,
  logline: undefined,
  genre: undefined,
  status: undefined,
  targetWords: undefined,
  currentWords: undefined
})
const formRules = reactive({
  name: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  genre: [{ required: true, message: '小说类型不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '状态：1-进行中，2-已完成，3-暂停不能为空', trigger: 'blur' }],
  targetWords: [{ required: true, message: '目标字数不能为空', trigger: 'blur' }],
  currentWords: [{ required: true, message: '当前字数不能为空', trigger: 'blur' }]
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
      formData.value = await ProjectApi.getProject(id)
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
    const data = formData.value as unknown as Project
    if (formType.value === 'create') {
      await ProjectApi.createProject(data)
      message.success(t('common.createSuccess'))
    } else {
      await ProjectApi.updateProject(data)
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
    name: undefined,
    title: undefined,
    logline: undefined,
    genre: undefined,
    status: undefined,
    targetWords: undefined,
    currentWords: undefined
  }
  formRef.value?.resetFields()
}
</script>