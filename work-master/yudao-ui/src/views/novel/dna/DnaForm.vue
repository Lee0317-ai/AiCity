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
      <el-form-item label="故事核心DNA" prop="storyDna">
        <el-input v-model="formData.storyDna" placeholder="请输入故事核心DNA" />
      </el-form-item>
      <el-form-item label="主角设定" prop="protagonist">
        <el-input v-model="formData.protagonist" placeholder="请输入主角设定" />
      </el-form-item>
      <el-form-item label="核心冲突" prop="coreConflict">
        <el-input v-model="formData.coreConflict" placeholder="请输入核心冲突" />
      </el-form-item>
      <el-form-item label="故事走向" prop="storyDirection">
        <el-input v-model="formData.storyDirection" placeholder="请输入故事走向" />
      </el-form-item>
      <el-form-item label="情感基调" prop="emotionalTone">
        <el-input v-model="formData.emotionalTone" placeholder="请输入情感基调" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { DnaApi, Dna } from '@/api/novel/dna'

/** 核心DNA 表单 */
defineOptions({ name: 'DnaForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  storyDna: undefined,
  protagonist: undefined,
  coreConflict: undefined,
  storyDirection: undefined,
  emotionalTone: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  storyDna: [{ required: true, message: '故事核心DNA不能为空', trigger: 'blur' }]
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
      formData.value = await DnaApi.getDna(id)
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
    const data = formData.value as unknown as Dna
    if (formType.value === 'create') {
      await DnaApi.createDna(data)
      message.success(t('common.createSuccess'))
    } else {
      await DnaApi.updateDna(data)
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
    storyDna: undefined,
    protagonist: undefined,
    coreConflict: undefined,
    storyDirection: undefined,
    emotionalTone: undefined
  }
  formRef.value?.resetFields()
}
</script>