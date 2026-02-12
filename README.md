# 智慧健康管理平台（Vue3 + Element Plus）

一个基于 Vue 3、Element Plus、Pinia、Vue Router 与 Vite 构建的健康管理平台，提供统一的现代化界面与多角色智能体聊天、健康分析、运动知识等模块。

## 技术栈
- Vue 3、Vue Router、Pinia
- Element Plus
- Vite
- ECharts
- Splitpanes
- Axios

## 主要功能
- 个人仪表盘：核心指标可视化
- 档案管理：资料维护与表单校验
- 个人健康分析：评分、营养均衡度、运动素质、AI 小助手
- 运动知识：搜索与“AI 推荐”功能入口
- 聊天室：支持“医生”“营养师”“运动知识专家”等智能体角色选择与对话
- 统一美术风格：玻璃态卡片、渐变标题、主题配色与暗黑模式

## 快速开始
```bash
# 安装依赖
npm install

# 开发模式（默认端口 80）
npm run dev

# 生产构建
npm run build:prod

# 预览构建产物
npm run preview
```

## 开发脚本
- dev：启动本地开发服务器
- build:prod：构建生产包
- build:stage：构建预发布包（staging）
- preview：本地预览构建结果

## 环境与配置
- Node.js：建议使用 18+ 版本
- 后端代理：见 vite.config.js
  - /dev-api 代理到 http://localhost:8080
  - /v3/api-docs/* 代理到 http://localhost:8080
- 端口：开发服务器默认 80，可在 vite.config.js 中修改

## 主题与风格
- 主题色：跟随 Element Plus 变量（--el-color-primary）
- 暗黑模式：在顶部导航栏点击主题图标切换
- 视觉统一：侧边栏、导航栏、标签栏采用半透明玻璃态与统一 hover/active 行为
  - 侧边栏激活项：浅主题底色 + 左侧主题高亮条
  - 标签栏：非激活为主题浅色底；激活为主题主色；悬停为浅主题色
- 可定制变量：src/assets/styles/variables.module.scss

## 目录结构（节选）
```
src/
  layout/              # 布局：侧边栏、顶部导航、标签栏
  views/
    dash/              # 个人仪表盘
    profile/           # 档案管理、健康分析
    exercise/          # 运动知识
    chat/              # 聊天室（多角色智能体）
  store/               # Pinia 状态
  router/              # 路由
  assets/styles/       # 全局样式与主题变量
vite.config.js         # 开发服务器与代理配置
```

## 常见问题
- 标签栏颜色与主题不一致：已统一为主题浅色/主色，请确保浏览器缓存已刷新（建议强刷或重新启动 dev）
- 文字对比度偏低：侧边栏与导航栏采用渐变玻璃态并增加边界线，若仍不满足可在 variables.module.scss 中调整 --sidebar-bg 与 --sidebar-border
- lint/typecheck：当前项目未提供统一脚本，如需加入，请在 scripts 增加相应命令并同步到文档

## 部署
```bash
npm run build:prod
# 将 dist 目录部署到静态资源服务器或 CDN
```

## Git 初始化与推送
```bash
# 初始化仓库并提交
git init
git add -A
git commit -m "Initial commit"
git branch -M main

# 绑定远程并推送
git remote add origin <你的仓库地址>
git push -u origin main
```

## 许可证
MIT
