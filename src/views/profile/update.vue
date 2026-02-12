<template>
  <div class="app-container profile-container">
    <el-row :gutter="20" class="mb20">
      <el-col :span="24">
        <el-card shadow="never" class="header-card">
          <div class="title">档案管理</div>
        </el-card>
      </el-col>
    </el-row>
    <el-card class="box-card">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="姓名" prop="field103">
              <el-input v-model="formData.field103" type="text" placeholder="请输入姓名" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年龄" prop="field104">
              <el-input v-model="formData.field104" type="text" placeholder="请输入年龄" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别" prop="field128">
              <el-radio-group v-model="formData.field128" size="default">
                <el-radio v-for="(item, index) in field128Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="血压" prop="field113">
              <el-input v-model="formData.field113" type="text" placeholder="请输入血压" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身高/cm" prop="field107">
              <el-input v-model="formData.field107" type="text" placeholder="请输入身高/cm" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="体重/kg" prop="field109">
              <el-input v-model="formData.field109" type="text" placeholder="请输入体重/kg" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="胆固醇" prop="field114">
              <el-input v-model="formData.field114" type="text" placeholder="请输入胆固醇" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="血糖" prop="field110">
              <el-input v-model="formData.field110" type="text" placeholder="请输入血糖" clearable :style="{width: '100%'}"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="是否吸烟" prop="field121">
              <el-radio-group v-model="formData.field121" size="default">
                <el-radio v-for="(item, index) in field121Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否喝酒" prop="field122">
              <el-radio-group v-model="formData.field122" size="default">
                <el-radio v-for="(item, index) in field122Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有无过敏" prop="field123">
              <el-radio-group v-model="formData.field123" size="default">
                <el-radio v-for="(item, index) in field123Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有无疾病" prop="field127">
              <el-radio-group v-model="formData.field127" size="default">
                <el-radio v-for="(item, index) in field127Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="身份" prop="field129">
              <el-radio-group v-model="formData.field129" size="default">
                <el-radio-button v-for="(item, index) in field129Options" :key="index" :value="item.value" :disabled="item.disabled">{{item.label}}</el-radio-button>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
        </div>
      </el-form>
    </el-card>
  </div>
</template>
<script setup>
const {
  proxy
} = getCurrentInstance()
const formRef = ref()
const data = reactive({
  formData: {
    field103: undefined,
    field104: undefined,
    field128: 0,
    field113: undefined,
    field107: undefined,
    field109: undefined,
    field114: '',
    field110: '',
    field121: 0,
    field122: 0,
    field123: 0,
    field127: 0,
    field129: 0,
  },
  rules: {
    field103: [{
      required: true,
      message: '请输入姓名',
      trigger: 'blur'
    }],
    field104: [{
      required: true,
      message: '请输入年龄',
      trigger: 'blur'
    }],
    field128: [{
      required: true,
      message: '性别不能为空',
      trigger: 'change'
    }],
    field113: [],
    field107: [{
      required: true,
      message: '请输入身高/cm',
      trigger: 'blur'
    }],
    field109: [{
      required: true,
      message: '请输入体重/kg',
      trigger: 'blur'
    }],
    field114: [],
    field110: [],
    field121: [{
      required: true,
      message: '是否吸烟不能为空',
      trigger: 'change'
    }],
    field122: [{
      required: true,
      message: '是否喝酒不能为空',
      trigger: 'change'
    }],
    field123: [{
      required: true,
      message: '有无过敏不能为空',
      trigger: 'change'
    }],
    field127: [{
      required: true,
      message: '有无疾病不能为空',
      trigger: 'change'
    }],
    field129: [{
      required: true,
      message: '身份不能为空',
      trigger: 'change'
    }],
  }
})
const {
  formData,
  rules
} = toRefs(data)
const field128Options = ref([{
  "label": "男",
  "value": 1
}, {
  "label": "女",
  "value": 2
}])
const field121Options = ref([{
  "label": "是",
  "value": 1
}, {
  "label": "否",
  "value": 2
}])
const field122Options = ref([{
  "label": "是",
  "value": 1
}, {
  "label": "否",
  "value": 2
}])
const field123Options = ref([{
  "label": "有",
  "value": 1
}, {
  "label": "无",
  "value": 2
}])
const field127Options = ref([{
  "label": "有",
  "value": 1
}, {
  "label": "无",
  "value": 2
}])
const field129Options = ref([{
  "label": "学生",
  "value": 1
}, {
  "label": "上班族",
  "value": 2
}, {
  "label": "健身人群",
  "value": ""
}])
/**
 * @name: 表单提交
 * @description: 表单提交方法
 * @return {*}
 */
function submitForm() {
  formRef.value.validate((valid) => {
    if (!valid) return
    // TODO 提交表单
  })
}
/**
 * @name: 表单重置
 * @description: 表单重置方法
 * @return {*}
 */
function resetForm() {
  formRef.value.resetFields()
}

</script>
<style lang="scss" scoped>
.profile-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%);
  padding: 20px;
  min-height: calc(100vh - 84px);
}
.mb20 { margin-bottom: 20px; }
.header-card .title {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(90deg, var(--el-color-primary) 0%, var(--el-color-primary-light-5) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
:deep(.el-card) {
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: saturate(180%) blur(8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  transition: transform .2s ease, box-shadow .2s ease;
}
:deep(.el-card:hover) {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}
:deep(.el-card__header) {
  border-bottom: none;
  font-weight: 600;
  padding: 14px 16px;
  color: #2e3a4e;
}
:deep(.el-card__body) {
  padding: 18px;
}
:deep(.el-form-item__label) {
  color: #5e6d82;
}
:deep(.el-input__wrapper),
:deep(.el-radio-group),
:deep(.el-radio-button__inner) {
  border-radius: 8px;
}
.form-actions {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}
</style>
