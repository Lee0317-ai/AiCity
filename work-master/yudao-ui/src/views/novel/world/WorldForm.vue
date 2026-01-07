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
      <el-form-item label="世界观名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入世界观名称" />
      </el-form-item>
      <el-form-item label="物理/法则维度" prop="physicalRules">
        <el-input v-model="formData.physicalRules" placeholder="请输入物理/法则维度" />
      </el-form-item>
      <el-form-item label="社会/权力维度" prop="socialStructure">
        <el-input v-model="formData.socialStructure" placeholder="请输入社会/权力维度" />
      </el-form-item>
      <el-form-item label="表象/符号维度" prop="visualSymbols">
        <el-input v-model="formData.visualSymbols" placeholder="请输入表象/符号维度" />
      </el-form-item>
      <el-form-item label="异常锚点" prop="abnormalAnchors">
        <el-input v-model="formData.abnormalAnchors" placeholder="请输入异常锚点" />
      </el-form-item>
      <el-form-item label="资源分配逻辑" prop="resourceAllocation">
        <el-input v-model="formData.resourceAllocation" placeholder="请输入资源分配逻辑" />
      </el-form-item>
      <el-form-item label="绝对禁忌" prop="absoluteTaboo">
        <el-input v-model="formData.absoluteTaboo" placeholder="请输入绝对禁忌" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { WorldApi, World } from '@/api/novel/world'

/** 世界观 表单 */
defineOptions({ name: 'WorldForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  name: undefined,
  physicalRules: undefined,
  socialStructure: undefined,
  visualSymbols: undefined,
  abnormalAnchors: undefined,
  resourceAllocation: undefined,
  absoluteTaboo: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '世界观名称不能为空', trigger: 'blur' }]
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
      formData.value = await WorldApi.getWorld(id)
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
    const data = formData.value as unknown as World
    if (formType.value === 'create') {
      await WorldApi.createWorld(data)
      message.success(t('common.createSuccess'))
    } else {
      await WorldApi.updateWorld(data)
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
    name: undefined,
    physicalRules: undefined,
    socialStructure: undefined,
    visualSymbols: undefined,
    abnormalAnchors: undefined,
    resourceAllocation: undefined,
    absoluteTaboo: undefined
  }
  formRef.value?.resetFields()
}
</script>