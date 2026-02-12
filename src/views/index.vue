<template>
  <div class="app-container home">
    <el-row :gutter="20">
      <el-col :sm="24" :lg="12" style="padding-left: 20px">
        <h2>智慧营养健康平台</h2>
        <p>
         感谢您的使用，本平台是集AI,运动，饮食，健康数据监测于一体的综合性健康管理系统，旨在为用户提供个性化的健康解决方案，帮助用户实现全面的健康管理和生活质量提升。
        </p>
        <p>
          <b>当前版本:</b> <span>v{{ version }}</span>
        </p>
        <p>
          <el-tag type="danger">当前状态：开发中</el-tag>
        </p>
        <p>
          <el-button
            type="primary"
            icon="Cloudy"
            plain
            @click="goTarget('https://gitee.com/shiroboki')"
            >访问gitee</el-button
          >
          <el-button
            icon="HomeFilled"
            plain
            @click="goTarget('https://github.com/Shiroboki')"
            >访问github</el-button
          >
        </p>
      </el-col>


    </el-row>
    <el-divider />
    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <span>AI集成</span>
            </div>
          </template>
          <div class="body">
            <p>
              集成AI分析，提供个性化智能健康建议、风险评估和个性化健康方案。
            </p>
            <p>
              通过AI分析用户的健康数据，帮助用户更好地理解自己的健康状况。
            </p>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <span>开发历史</span>
            </div>
          </template>
          <el-collapse accordion>
            <el-collapse-item title="v1.0.0 - 2026-01-09">
              <ol>
                <li>智慧健康管理平台基础界面搭建</li>
              </ol>
            </el-collapse-item>
            <el-collapse-item title="v1.0.1 - 2026-02-12">
              <ol>
                <li>智慧健康管理平台功能模块创建</li>
                <li>智慧健康管理平台整体UI美化</li>
              </ol>
            </el-collapse-item>
          </el-collapse>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="8">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <span>项目特色</span>
            </div>
          </template>
          <el-collapse accordion>
            <el-collapse-item title="基于AI agent的智能聊天模型">
              <ol>
                <li>基于AI agent的智能聊天模型，提供个性化的健康建议和支持。</li>
                <li>用户可以通过与AI agent的交互，获取实时的健康建议、风险评估和个性化健康方案。</li>
              </ol>
            </el-collapse-item>
          </el-collapse>
        </el-card>
      </el-col>
      
    </el-row>
  </div>
</template>

<script setup name="Index">
const version = ref('1.0.0')

function goTarget(url) {
  window.open(url, '__blank')
}
</script>

<style scoped lang="scss">
.home {
  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }
  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }
  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-family: "open sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;

    b {
      font-weight: 700;
    }
  }

  .update-log {
    ol {
      display: block;
      list-style-type: decimal;
      margin-block-start: 1em;
      margin-block-end: 1em;
      margin-inline-start: 0;
      margin-inline-end: 0;
      padding-inline-start: 40px;
    }
  }
}
</style>

