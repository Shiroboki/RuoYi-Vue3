<template>
  <div class="health-knowledge-system">
    <div class="main-content">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item>首页</el-breadcrumb-item>
          <el-breadcrumb-item>系统功能</el-breadcrumb-item>
          <el-breadcrumb-item>运动知识</el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <el-row :gutter="20" class="mb20">
        <el-col :span="24">
          <el-card shadow="never" class="header-card">
            <div class="title">运动知识</div>
          </el-card>
        </el-col>
      </el-row>

      <el-card class="box-card search-card">
        <div class="search-bar">
          <el-input
            v-model="searchQuery"
            placeholder="请输入关键字"
            clearable
            @keyup.enter="handleSearch"
            class="search-input"
          />
          <el-button type="primary" :disabled="!searchQuery" @click="handleSearch">搜索</el-button>
          <router-link class="ai-link" to="/ai/aiask">不知道该选哪种？试试AI推荐</router-link>
        </div>
      </el-card>

      <div class="sports-grid">
        <el-card
          class="sport-card"
          v-for="(sport, index) in sportsList"
          :key="index"
        >
          <div class="sport-header">{{ sport.name }}</div>
          <div class="sport-info">
            <p class="sport-type">运动种类: {{ sport.type }}</p>
            <p class="sport-time">适宜时间: {{ sport.time }}分钟</p>
            <p class="sport-heart">适宜心率: {{ sport.heartRate }}次/分</p>
            <p class="sport-frequency">适宜频率: {{ sport.frequency }}/周</p>
            <p class="sport-speed" v-if="sport.speed && sport.speed !== '无'">推荐速度: {{ sport.speed }}</p>
            <p class="sport-speed" v-else>推荐速度: 无</p>
          </div>
          <el-button class="detail-btn" type="success" plain>查看详情</el-button>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HealthKnowledgeSystem',
  data() {
    return {
      searchQuery: '',
      sportsList: [
        {
          name: '越野跑',
          type: '越野跑',
          time: 33,
          heartRate: '130-180',
          frequency: '3-4次',
          speed: '8km/h'
        },
        {
          name: '瑜伽',
          type: '瑜伽',
          time: 60,
          heartRate: '90-110',
          frequency: '1-2次',
          speed: '无'
        },
        {
          name: '羽毛球',
          type: '羽毛球',
          time: 120,
          heartRate: '130-150',
          frequency: '3-4次',
          speed: '无'
        },
        {
          name: '慢跑',
          type: '慢跑',
          time: 60,
          heartRate: '130-150',
          frequency: '3-4次',
          speed: '6km/h'
        },
        {
          name: '跑步',
          type: '跑步',
          time: 45,
          heartRate: '140-180',
          frequency: '4-5次',
          speed: '10km/h'
        },
        {
          name: '太极拳',
          type: '太极拳',
          time: 60,
          heartRate: '80-100',
          frequency: '3-4次',
          speed: '无'
        }
      ]
    }
  },
  methods: {
    handleSearch() {
      this.$message.success('正在搜索: ' + this.searchQuery);
    }
  }
}
</script>

<style scoped>
.health-knowledge-system {
  display: flex;
  min-height: calc(100vh - 84px);
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%);
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 左侧导航栏样式 */
.sidebar {
  width: 220px;
  background-color: #0f1c35;
  color: white;
  position: relative;
  overflow-y: auto;
}

.logo {
  padding: 20px 0;
  text-align: center;
  font-size: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar nav ul li {
  padding: 15px 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.sidebar nav ul li:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.sidebar nav ul li a {
  color: white;
  text-decoration: none;
  display: block;
}

.sidebar nav ul li.active {
  background-color: #1e3a8a;
}

.sidebar-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
  text-align: right;
}

/* 主内容区域样式 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow-y: auto;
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

/* 面包屑导航 */
.breadcrumb {
  margin-bottom: 20px;
  padding: 10px 0;
}

/* 搜索卡 */
.search-card {
  margin-bottom: 20px;
}
.search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.search-input {
  flex: 1;
}
.ai-link {
  color: var(--el-color-primary);
  font-size: 14px;
}

/* 运动卡片网格 */
.sports-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(260px, 1fr));
  gap: 20px;
}

.sport-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.sport-header {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 15px;
}

.sport-info p {
  margin: 8px 0;
  color: #666;
  font-size: 14px;
}

.detail-btn {
  margin-top: 15px;
  align-self: flex-start;
}

@media (max-width: 1200px) {
  .sports-grid {
    grid-template-columns: repeat(2, minmax(240px, 1fr));
  }
}
@media (max-width: 768px) {
  .sports-grid {
    grid-template-columns: 1fr;
  }
  .search-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .ai-link {
    margin-top: 4px;
  }
}
</style>
