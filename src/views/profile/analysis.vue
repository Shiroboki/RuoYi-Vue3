<template>
  <div class="health-assessment-system">
    
    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 顶部导航 -->
      <header>
        <div class="page-title">健康评估报告中心</div>
        <div class="header-actions">
          <button class="btn btn-light">新建报告</button>
        </div>
      </header>
      
      <!-- 报告卡片 -->
      <div class="report-card">
        <!-- 报告头部 -->
        <div class="report-header">
          <div class="report-title">
            <span>个人健康评估报告</span>
            <div class="report-id">报告编号: WHS-2026-HB001</div>
          </div>
          <div class="report-time">更新时间: 2026-01-08 10:00</div>
        </div>
        
        <!-- 健康评分区域 -->
        <div class="health-score-section">
          <div class="score-circle">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="55" fill="none" stroke="#e0e0e0" stroke-width="8"></circle>
              <circle cx="60" cy="60" r="55" fill="none" stroke="#4caf50" stroke-width="8" 
                      :stroke-dasharray="circumference" 
                      :stroke-dashoffset="dashOffset"
                      stroke-linecap="round" transform="rotate(-90 60 60)"></circle>
            </svg>
            <div class="score-text">
              <div class="score-number">88</div>
              <div class="score-label">健康评分</div>
              <div class="score-status">状态: 优秀</div>
            </div>
          </div>
          
          <!-- 评估综述 -->
          <div class="assessment-summary">
            <h3>评估综述</h3>
            <p>基于您上传的12项身体指标及近7天运动数据，您的身体机能处于良好水平。代谢率高于同龄人15%。心肺功能评级为"强"。</p>
            <p>建议：当前主要压力源来自"久坐时间"，建议每60分钟进行一次全身拉伸。饮食中可适当增加优质脂肪摄入。</p>
            <button class="btn btn-primary download-btn">导出 PDF 报告</button>
          </div>
        </div>
        
        <!-- 健康指标卡片 -->
        <div class="health-metrics">
          <!-- 肥胖与成分 -->
          <div class="metric-card">
            <div class="card-header">
              <span>肥胖与成分</span>
              <span class="risk-level low-risk">低风险</span>
            </div>
            <div class="metric-item">
              <span>BMI指数</span>
              <span class="value green">22.5 (正常)</span>
            </div>
            <div class="metric-item">
              <span>体脂率</span>
              <span class="value green">18.2%</span>
            </div>
            <div class="metric-item">
              <span>内脏脂肪等级</span>
              <span class="value green">4 (标准)</span>
            </div>
          </div>
          
          <!-- 慢病预警 -->
          <div class="metric-card">
            <div class="card-header">
              <span>慢病预警</span>
              <span class="risk-level medium-risk">中风险</span>
            </div>
            <div class="metric-item">
              <span>血压水平</span>
              <div class="progress-bar orange">
                <div style="width: 70%;"></div>
              </div>
              <span class="value">135/85 (偏高)</span>
            </div>
            <div class="metric-item">
              <span>血糖趋势</span>
              <div class="progress-bar yellow">
                <div style="width: 60%;"></div>
              </div>
              <span class="value">5.4 (平稳)</span>
            </div>
            <div class="metric-item">
              <span>心血管风险系数</span>
              <div class="progress-bar light-orange">
                <div style="width: 50%;"></div>
              </div>
              <span class="value">1.2 (轻度波动)</span>
            </div>
          </div>
          
          <!-- 压力与睡眠 -->
          <div class="metric-card">
            <div class="card-header">
              <span>压力与睡眠</span>
              <span class="risk-level low-risk">低风险</span>
            </div>
            <div class="metric-item">
              <span>降压效率</span>
              <div class="progress-bar blue">
                <div style="width: 90%;"></div>
              </div>
              <span class="value">92%</span>
            </div>
            <div class="metric-item">
              <span>压力指数 (PRI)</span>
              <div class="progress-bar indigo">
                <div style="width: 20%;"></div>
              </div>
              <span class="value">轻度</span>
            </div>
            <div class="metric-item">
              <span>深度睡眠时长</span>
              <span class="value">2.5h</span>
            </div>
          </div>
          
          <!-- 营养均衡度 -->
          <div class="metric-card">
            <div class="card-header">
              <span>营养均衡度</span>
              <span class="risk-level good">良好</span>
            </div>
            <div class="metric-item">
              <span>蛋白质摄入</span>
              <span class="value">达标</span>
            </div>
            <div class="metric-item">
              <span>维生素分布</span>
              <span class="value">均衡</span>
            </div>
            <div class="metric-item">
              <span>每日热量缺口</span>
              <span class="value positive">+150 kcal</span>
            </div>
          </div>
          
          <!-- 运动素质 -->
          <div class="metric-card">
            <div class="card-header">
              <span>运动素质</span>
              <span class="risk-level excellent">优秀</span>
            </div>
            <div class="metric-item">
              <span>最大氧气量</span>
              <span class="value">45 ml/kg/min</span>
            </div>
            <div class="metric-item">
              <span>肌肉耐力</span>
              <span class="value">等级 A</span>
            </div>
            <div class="metric-item">
              <span>柔韧性测试</span>
              <span class="value">合格</span>
            </div>
          </div>
          
          <!-- AI小助手 -->
          <div class="metric-card ai-assistant">
            <div class="card-header">
              <span>AI小助手</span>
            </div>
            <div class="ai-content">
              <p>根据您今日活动量较低，根据您的评估报告，建议进行30分钟有氧运动，以缓解压力并提升活力。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HealthAssessment',
  data() {
    return {
      score: 88,
      circumference: 2 * Math.PI * 55, // 圆周长 = 2πr
      dashOffset: 0
    }
  },
  created() {
    // 根据评分计算圆环进度
    this.updateScoreRing(this.score);
  },
  methods: {
    updateScoreRing(score) {
      // 假设100分为满分，计算圆环显示比例
      const progress = (score / 100) * this.circumference;
      this.dashOffset = this.circumference - progress;
    }
  }
}
</script>

<style scoped>
.health-assessment-system {
  display: flex;
  min-height: calc(100vh - 84px);
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%);
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* 左侧导航栏样式 */
.sidebar {
  width: 220px;
  background-color: #1a2333;
  color: white;
  padding-top: 40px;
}

.system-title {
  text-align: center;
  padding: 10px 0;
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
  position: relative;
  transition: all 0.3s;
}

.sidebar nav ul li:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.sidebar nav ul li.active {
  background-color: #2e86de;
}

.sidebar nav ul li a {
  color: white;
  text-decoration: none;
  font-size: 14px;
}

/* 主内容区样式 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
}

header {
  background-color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.page-title {
  font-size: 18px;
  font-weight: bold;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 15px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-light {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  color: #333;
}

.btn-light:hover {
  background-color: #e9ecef;
}

.btn-primary {
  background-color: #2e86de;
  color: white;
  border: none;
}

.btn-primary:hover {
  background-color: #1e73be;
}

/* 报告卡片样式 */
.report-card {
  background: rgba(255, 255, 255, 0.75);
  border-radius: 12px;
  margin: 20px;
  overflow: hidden;
  backdrop-filter: saturate(180%) blur(8px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.report-header {
  padding: 20px;
  background-color: #fff;
  border-bottom: 1px solid #eee;
}

.report-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.report-id {
  font-size: 12px;
  color: #868e96;
  background-color: #f1f3f5;
  padding: 3px 8px;
  border-radius: 10px;
}

.report-time {
  font-size: 12px;
  color: #868e96;
}

/* 健康评分区域样式 */
.health-score-section {
  padding: 20px;
  display: flex;
  gap: 20px;
  background-color: #fff;
}

.score-circle {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 120px;
  height: 120px;
}

.score-circle svg {
  position: relative;
  z-index: 1;
}

.score-circle svg circle {
  transition: stroke-dashoffset 0.5s ease-in-out;
}

.score-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-number {
  font-size: 42px;
  font-weight: bold;
  color: var(--el-color-primary);
}

.score-label {
  font-size: 14px;
  color: #868e96;
}

.score-status {
  font-size: 12px;
  color: #2ecc71;
}

.assessment-summary {
  flex: 1;
}

.assessment-summary h3 {
  margin-bottom: 15px;
  color: #343a40;
  font-size: 16px;
}

.assessment-summary p {
  margin-bottom: 15px;
  line-height: 1.6;
  color: #495057;
  font-size: 14px;
}

.download-btn {
  background-color: var(--el-color-primary);
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.download-btn:hover {
  background-color: var(--el-color-primary-dark-2);
}

/* 健康指标卡片样式 */
.health-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(260px, 1fr));
  gap: 20px;
  padding: 20px;
}

.metric-card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: transform .2s ease, box-shadow .2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}

.card-header {
  padding: 15px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header span:first-child {
  font-size: 14px;
  font-weight: bold;
  color: #343a40;
}

.risk-level {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  color: white;
  font-weight: normal;
}

.low-risk {
  background-color: #2ecc71;
}

.medium-risk {
  background-color: #f39c12;
}

.high-risk {
  background-color: #e74c3c;
}

.good {
  background-color: #3498db;
}

.excellent {
  background-color: #27ae60;
}

.metric-item {
  padding: 12px 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f5f5f5;
}

.metric-item:last-child {
  border-bottom: none;
}

.metric-item span:first-child {
  color: #747d8c;
  font-size: 13px;
}

.value {
  font-size: 13px;
}

.green {
  color: #2ecc71;
}

.orange {
  color: #f39c12;
}

.yellow {
  color: #f1c40f;
}

.red {
  color: #e74c3c;
}

.blue {
  color: #3498db;
}

.indigo {
  color: #9b59b6;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background-color: #ecf0f1;
  border-radius: 3px;
  overflow: hidden;
  margin-right: 8px;
  flex-grow: 0;
}

.progress-bar div {
  height: 100%;
  background-color: inherit;
}

.ai-assistant {
  grid-column: 1 / -1;
}

.ai-content {
  padding: 15px;
  font-size: 13px;
  color: #747d8c;
  line-height: 1.6;
}

@media (max-width: 1200px) {
  .health-metrics {
    grid-template-columns: repeat(2, minmax(240px, 1fr));
  }
}

@media (max-width: 768px) {
  .health-metrics {
    grid-template-columns: 1fr;
  }
  .health-score-section {
    flex-direction: column;
  }
}
</style>
