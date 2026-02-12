<template>
  <div class="app-container">

    <!-- 主内容区 -->
    <main class="main-content">

      <!-- AI问答区域 -->
      <section class="ai-section">
        <div class="ai-container">
          <div class="input-group">
            <input 
              type="text" 
              placeholder="请输入您的需求" 
              v-model="question"
              @keyup.enter="getAnswer"
            >
            <button class="btn-primary" @click="getAnswer">获取建议</button>
            <button class="btn-secondary" @click="clearInput">重置</button>
          </div>
          <div class="answer-section">
            <div class="answer-label">建议：</div>
            <div class="answer-content" ref="answerContent">
              {{ answer }}
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      question: '',
      answer: ''
    }
  },
  methods: {
    getAnswer() {
      if (!this.question.trim()) {
        alert('请输入您的问题');
        return;
      }
      
      // 模拟API请求获取回答
      this.answer = '您好！我是AI健康助手。您的问题是："' + this.question + '"。根据您描述的情况，我建议您保持良好的作息习惯，适当进行有氧运动，如慢跑、游泳等，同时注意均衡饮食，摄入足够的蛋白质和维生素。如果问题持续，请及时咨询专业医生。';
      this.question = '';
      
      // 确保答案可见
      this.$nextTick(() => {
        this.$refs.answerContent.scrollTop = this.$refs.answerContent.scrollHeight;
      });
    },
    clearInput() {
      this.question = '';
      this.answer = '';
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Microsoft YaHei", sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
}

.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

/* 顶部导航栏 */
.top-navbar {
  background-color: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  padding: 12px 20px;
}

.top-navbar nav {
  display: flex;
  overflow-x: auto;
  white-space: nowrap;
}

.nav-item {
  padding: 8px 16px;
  margin-right: 10px;
  text-decoration: none;
  color: #333;
  border-radius: 4px;
  font-size: 14px;
}

.nav-item:hover {
  background-color: #f0f0f0;
}

.nav-item.active {
  background-color: #e1f9e7;
  color: #1aad19;
}

.dropdown-icon {
  font-size: 10px;
  margin-left: 4px;
}

/* 主内容区 */
.main-content {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 侧边栏 */
.sidebar {
  width: 200px;
  background-color: #2d3b4e;
  color: white;
  padding: 20px 0;
}

.sidebar h3 {
  padding: 0 20px 15px;
  font-size: 16px;
  font-weight: normal;
}

.sidebar ul {
  list-style: none;
}

.sidebar li {
  padding: 12px 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  font-size: 14px;
}

.sidebar li:hover {
  background-color: #3a4a62;
}

.sidebar li.active {
  background-color: #3a4a62;
  position: relative;
}

.sidebar li i {
  margin-right: 10px;
  width: 20px;
  height: 20px;
  background-color: #4d6b8d;
  border-radius: 50%;
  display: inline-block;
  margin-right: 10px;
}

.sidebar li.active i {
  background-color: #1890ff;
}

/* AI问答区域 */
.ai-section {
  flex: 1;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background-color: #f5f7fa;
}

.ai-container {
  width: 100%;
  max-width: 800px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 20px;
}

.input-group {
  display: flex;
  margin-bottom: 20px;
  gap: 10px;
}

.input-group input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
}

.input-group input:focus {
  border-color: #1890ff;
}

.btn-primary {
  background-color: #1890ff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn-primary:hover {
  background-color: #40a9ff;
}

.btn-secondary {
  background-color: #52c41a;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn-secondary:hover {
  background-color: #73d13d;
}

.answer-section {
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  padding: 15px;
  min-height: 200px;
  max-height: 400px;
  overflow-y: auto;
  margin-top: 10px;
}

.answer-label {
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.answer-content {
  line-height: 1.8;
  font-size: 14px;
  color: #333;
}
</style>