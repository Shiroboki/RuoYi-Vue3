<template>
  <div class="app-container dashboard-container">
    <el-row :gutter="20" class="mb20">
      <el-col :span="24">
        <el-card shadow="never" class="header-card">
          <div class="title">健康评估仪表盘</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :lg="8" :sm="24">
        <el-card header="身体信息" class="box-card card-height">
          <div class="info-item"><span>身高</span><span>175 cm</span></div>
          <div class="info-item"><span>体重</span><span>78 kg</span></div>
          <div class="info-item"><span>BMI</span><span>22.8 (正常)</span></div>
          <div class="info-item"><span>心率</span><span>72 次/分</span></div>
          <div class="info-item"><span>血压</span><span>120 / 80</span></div>
        </el-card>
      </el-col>
      <el-col :lg="8" :sm="24">
        <el-card header="健康分析" class="box-card card-height">
          <div class="analysis-item">
            <span>肥胖风险</span>
            <el-tag type="success" effect="dark">低</el-tag>
          </div>
          <div class="analysis-item">
            <span>患病风险</span>
            <el-tag type="success" effect="dark">低</el-tag>
          </div>
          <div class="analysis-item mt20">
            <span class="status-text success">当前健康状况良好</span>
          </div>
        </el-card>
      </el-col>
      <el-col :lg="8" :sm="24">
        <el-card header="基础代谢率" class="box-card card-height text-center">
          <div ref="gaugeChart" style="height: 180px;"></div>
          <div class="chart-label">代谢达标率</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="mt20">
      <el-col :lg="8" :sm="24">
        <el-card header="近 7 天运动量" class="box-card card-height">
          <div ref="barChart" style="height: 200px;"></div>
        </el-card>
      </el-col>
      <el-col :lg="8" :sm="24">
        <el-card header="生活习惯分析" class="box-card card-height">
          <div class="analysis-item"><span>运动频率</span><span class="text-success">良好</span></div>
          <div class="analysis-item"><span>久坐时间</span><span class="text-danger">偏高</span></div>
          <div class="analysis-item"><span>睡眠质量</span><span class="text-warning">一般</span></div>
          <div class="mt20">
            <span class="advice-text">建议增加日常活动</span>
          </div>
        </el-card>
      </el-col>
      <el-col :lg="8" :sm="24">
        <el-card header="综合健康评分" class="box-card card-height score-card">
          <div class="score-value">85</div>
          <div class="score-desc">健康等级：良好</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="DashIndex">
import * as echarts from 'echarts';
import { onMounted, ref } from 'vue';

const gaugeChart = ref(null);
const barChart = ref(null);
let primaryColor = '#1890ff';

onMounted(() => {
  const cs = getComputedStyle(document.documentElement);
  primaryColor = (cs.getPropertyValue('--el-color-primary') || '#1890ff').trim();
  initGauge();
  initBar();
});

// 初始化环形图 (代谢率)
const initGauge = () => {
  const myChart = echarts.init(gaugeChart.value);
  myChart.setOption({
    series: [{
      type: 'gauge',
      startAngle: 90,
      endAngle: -270,
      pointer: { show: false },
      progress: { show: true, overlap: false, roundCap: true, clip: false, itemStyle: { color: primaryColor } },
      axisLine: { lineStyle: { width: 12 } },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      title: { show: false },
      data: [{ value: 85, detail: { offsetCenter: ['0%', '0%'] } }],
      detail: { width: 50, height: 14, fontSize: 24, color: '#333', formatter: '{value}%' }
    }]
  });
};

// 初始化柱状图 (运动量)
const initBar = () => {
  const myChart = echarts.init(barChart.value);
  myChart.setOption({
    grid: { top: '10%', left: '3%', right: '3%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: ['1', '2', '3', '4', '5', '6', '7'], show: false },
    yAxis: { type: 'value', show: false },
    series: [{
      data: [12, 18, 11, 25, 22, 28, 30],
      type: 'bar',
      itemStyle: { color: primaryColor, borderRadius: [6, 6, 0, 0] },
      barWidth: '50%'
    }]
  });
};
</script>

<style lang="scss" scoped>
.dashboard-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%);
  padding: 20px;
  min-height: calc(100vh - 84px);

  .mb20 { margin-bottom: 20px; }
  .mt20 { margin-top: 20px; }
  .text-center { text-align: center; }

  .card-height {
    height: 280px;
  }

  .header-card {
    .title {
      font-size: 20px;
      font-weight: 700;
      padding-left: 0;
      background: linear-gradient(90deg, var(--el-color-primary) 0%, var(--el-color-primary-light-5) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }

  .info-item, .analysis-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    font-size: 15px;
    color: #5e6d82;
  }

  .status-text {
    font-weight: bold;
    font-size: 16px;
    &.success { color: #67C23A; }
  }

  .advice-text {
    color: var(--el-color-danger);
    font-size: 14px;
    font-weight: bold;
  }

  .chart-label {
    margin-top: -20px;
    color: #8a93a6;
    font-size: 14px;
  }

  .score-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: linear-gradient(180deg, #ffffff 0%, #f6f9ff 100%);
    border-radius: 12px;
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
    .score-value {
      font-size: 64px;
      color: var(--el-color-success);
      font-weight: bold;
      text-shadow: 0 6px 20px rgba(103, 194, 58, 0.25);
    }
    .score-desc {
      color: #5e6d82;
      font-size: 16px;
    }
  }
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
.text-success { color: var(--el-color-success); }
.text-danger { color: var(--el-color-danger); }
.text-warning { color: var(--el-color-warning); }
</style>
