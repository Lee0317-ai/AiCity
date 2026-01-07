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
      <el-form-item label="章节编号" prop="chapterNumber">
        <el-input v-model="formData.chapterNumber" placeholder="请输入章节编号" />
      </el-form-item>
      <el-form-item label="章节标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入章节标题" />
      </el-form-item>
      <el-form-item label="核心作用" prop="coreFunction">
        <el-input v-model="formData.coreFunction" placeholder="请输入核心作用" />
      </el-form-item>
      <el-form-item label="节奏指标，JSON格式" prop="rhythmIndex">
        <el-input v-model="formData.rhythmIndex" placeholder="请输入节奏指标，JSON格式" />
      </el-form-item>
      <el-form-item label="情节要点，JSON格式" prop="plotPoints">
        <el-input v-model="formData.plotPoints" placeholder="请输入情节要点，JSON格式" />
      </el-form-item>
      <el-form-item label="涉及角色ID，逗号分隔" prop="characterIds">
        <el-input v-model="formData.characterIds" placeholder="请输入涉及角色ID，逗号分隔" />
      </el-form-item>
      <el-form-item label="场景设置，JSON格式" prop="sceneSettings">
        <el-input v-model="formData.sceneSettings" placeholder="请输入场景设置，JSON格式" />
      </el-form-item>
      <el-form-item label="埋设伏笔，JSON格式" prop="foreshadowing">
        <el-input v-model="formData.foreshadowing" placeholder="请输入埋设伏笔，JSON格式" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { BlueprintApi, Blueprint } from '@/api/novel/blueprint'

/** 章节蓝图 表单 */
defineOptions({ name: 'BlueprintForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  chapterNumber: undefined,
  title: undefined,
  coreFunction: undefined,
  rhythmIndex: undefined,
  plotPoints: undefined,
  characterIds: undefined,
  sceneSettings: undefined,
  foreshadowing: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  chapterNumber: [{ required: true, message: '章节编号不能为空', trigger: 'blur' }],
  title: [{ required: true, message: '章节标题不能为空', trigger: 'blur' }]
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
      formData.value = await BlueprintApi.getBlueprint(id)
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
    const data = formData.value as unknown as Blueprint
    if (formType.value === 'create') {
      await BlueprintApi.createBlueprint(data)
      message.success(t('common.createSuccess'))
    } else {
      await BlueprintApi.updateBlueprint(data)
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
    chapterNumber: undefined,
    title: undefined,
    coreFunction: undefined,
    rhythmIndex: undefined,
    plotPoints: undefined,
    characterIds: undefined,
    sceneSettings: undefined,
    foreshadowing: undefined
  }
  formRef.value?.resetFields()
}
</script>