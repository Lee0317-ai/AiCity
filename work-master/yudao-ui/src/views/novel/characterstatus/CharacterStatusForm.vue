<template>
  <Dialog :title="dialogTitle" v-model="dialogVisible">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="100px"
      v-loading="formLoading"
    >
      <el-form-item label="角色ID" prop="characterId">
        <el-input v-model="formData.characterId" placeholder="请输入角色ID" />
      </el-form-item>
      <el-form-item label="项目ID" prop="projectId">
        <el-input v-model="formData.projectId" placeholder="请输入项目ID" />
      </el-form-item>
      <el-form-item label="当前状态" prop="currentStatus">
        <el-radio-group v-model="formData.currentStatus">
          <el-radio value="1">请选择字典生成</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="状态历史，JSON格式" prop="statusHistory">
        <el-input v-model="formData.statusHistory" placeholder="请输入状态历史，JSON格式" />
      </el-form-item>
      <el-form-item label="章节编号" prop="chapterNumber">
        <el-input v-model="formData.chapterNumber" placeholder="请输入章节编号" />
      </el-form-item>
      <el-form-item label="当前位置" prop="location">
        <el-input v-model="formData.location" placeholder="请输入当前位置" />
      </el-form-item>
      <el-form-item label="情绪状态" prop="emotionalState">
        <el-input v-model="formData.emotionalState" placeholder="请输入情绪状态" />
      </el-form-item>
      <el-form-item label="当前关系状态，JSON格式" prop="relationships">
        <el-input v-model="formData.relationships" placeholder="请输入当前关系状态，JSON格式" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { CharacterStatusApi, CharacterStatus } from '@/api/novel/characterstatus'

/** 角色状态 表单 */
defineOptions({ name: 'CharacterStatusForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  characterId: undefined,
  projectId: undefined,
  currentStatus: undefined,
  statusHistory: undefined,
  chapterNumber: undefined,
  location: undefined,
  emotionalState: undefined,
  relationships: undefined
})
const formRules = reactive({
  characterId: [{ required: true, message: '角色ID不能为空', trigger: 'blur' }],
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  chapterNumber: [{ required: true, message: '章节编号不能为空', trigger: 'blur' }]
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
      formData.value = await CharacterStatusApi.getCharacterStatus(id)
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
    const data = formData.value as unknown as CharacterStatus
    if (formType.value === 'create') {
      await CharacterStatusApi.createCharacterStatus(data)
      message.success(t('common.createSuccess'))
    } else {
      await CharacterStatusApi.updateCharacterStatus(data)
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
    characterId: undefined,
    projectId: undefined,
    currentStatus: undefined,
    statusHistory: undefined,
    chapterNumber: undefined,
    location: undefined,
    emotionalState: undefined,
    relationships: undefined
  }
  formRef.value?.resetFields()
}
</script>