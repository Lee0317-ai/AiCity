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
      <el-form-item label="标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入标题" />
      </el-form-item>
      <el-form-item label="结构类型：three_act-三幕式，hero_journey-英雄之旅等" prop="structureType">
        <el-select v-model="formData.structureType" placeholder="请选择结构类型：three_act-三幕式，hero_journey-英雄之旅等">
          <el-option label="请选择字典生成" value="" />
        </el-select>
      </el-form-item>
      <el-form-item label="情节内容" prop="content">
        <Editor v-model="formData.content" height="150px" />
      </el-form-item>
      <el-form-item label="关键情节点，JSON格式" prop="plotPoints">
        <el-input v-model="formData.plotPoints" placeholder="请输入关键情节点，JSON格式" />
      </el-form-item>
      <el-form-item label="情感曲线，JSON格式" prop="emotionalCurve">
        <el-input v-model="formData.emotionalCurve" placeholder="请输入情感曲线，JSON格式" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="submitForm" type="primary" :disabled="formLoading">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script setup lang="ts">
import { PlotApi, Plot } from '@/api/novel/plot'

/** 情节架构 表单 */
defineOptions({ name: 'PlotForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  projectId: undefined,
  title: undefined,
  structureType: undefined,
  content: undefined,
  plotPoints: undefined,
  emotionalCurve: undefined
})
const formRules = reactive({
  projectId: [{ required: true, message: '项目ID不能为空', trigger: 'blur' }],
  title: [{ required: true, message: '标题不能为空', trigger: 'blur' }]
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
      formData.value = await PlotApi.getPlot(id)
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
    const data = formData.value as unknown as Plot
    if (formType.value === 'create') {
      await PlotApi.createPlot(data)
      message.success(t('common.createSuccess'))
    } else {
      await PlotApi.updatePlot(data)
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
    title: undefined,
    structureType: undefined,
    content: undefined,
    plotPoints: undefined,
    emotionalCurve: undefined
  }
  formRef.value?.resetFields()
}
</script>