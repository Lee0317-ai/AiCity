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
      <el-form-item label="角色名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入角色名称" />
      </el-form-item>
      <el-form-item label="角色类型" prop="type">
        <el-select v-model="formData.type" placeholder="请选择角色类型">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="角色描述" prop="description">
        <Editor v-model="formData.description" height="150px" />
      </el-form-item>
      <el-form-item label="角色背景" prop="background">
        <el-input v-model="formData.background" placeholder="请输入角色背景" />
      </el-form-item>
      <el-form-item label="性格特征" prop="personality">
        <el-input v-model="formData.personality" placeholder="请输入性格特征" />
      </el-form-item>
      <el-form-item label="外貌特征" prop="appearance">
        <el-input v-model="formData.appearance" placeholder="请输入外貌特征" />
      </el-form-item>
      <el-form-item label="角色关系，JSON格式" prop="relationships">
        <el-input v-model="formData.relationships" placeholder="请输入角色关系，JSON格式" />
      </el-form-item>
      <el-form-item label="动力学三角：表面追求、深层渴望、灵魂需求" prop="dynamicsTriangle">
        <el-input v-model="formData.dynamicsTriangle" placeholder="请输入动力学三角：表面追求、深层渴望、灵魂需求" />
      </el-form-item>
      <el-form-item label="核心冲突网" prop="coreConflict">
        <el-input v-model="formData.coreConflict" placeholder="请输入核心冲突网" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { CharacterApi, Character } from '@/api/novel/character'

/** 角色动力学 表单 */
defineOptions({ name: 'CharacterForm' })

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
  type: undefined,
  description: undefined,
  background: undefined,
  personality: undefined,
  appearance: undefined,
  relationships: undefined,
  dynamicsTriangle: undefined,
  coreConflict: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  name: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }]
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
      formData.value = await CharacterApi.getCharacter(id)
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
    const data = formData.value as unknown as Character
    if (formType.value === 'create') {
      await CharacterApi.createCharacter(data)
      message.success(t('common.createSuccess'))
    } else {
      await CharacterApi.updateCharacter(data)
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
    type: undefined,
    description: undefined,
    background: undefined,
    personality: undefined,
    appearance: undefined,
    relationships: undefined,
    dynamicsTriangle: undefined,
    coreConflict: undefined
  }
  formRef.value?.resetFields()
}
</script>