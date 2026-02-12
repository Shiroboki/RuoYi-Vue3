<template>
  <div class="chat-application">
    <div class="main-content">
      <el-row :gutter="20" class="mb20">
        <el-col :span="24">
          <el-card shadow="never" class="header-card">
            <div class="title">聊天室</div>
          </el-card>
        </el-col>
      </el-row>

      <div class="chat-area">
        <el-card class="online-users">
          <div class="section-header">
            <span>在线用户</span>
            <span class="hint">点击用户开始聊天</span>
          </div>
          <div class="user-list">
            <div 
              v-for="(user, index) in onlineUsers" 
              :key="index"
              class="user-item"
              :class="{ active: currentChatUser && currentChatUser.id === user.id }"
              @click="selectUser(user)"
            >
              <img :src="user.avatar" class="user-avatar" />
              <div class="user-info">
                <div class="user-name">{{ user.name }}</div>
                <div class="user-status">{{ user.status }}</div>
              </div>
            </div>
          </div>
        </el-card>
        
        <el-card class="chat-window">
          <div class="chat-header">
            <div class="chat-title">
              <span>{{ currentChatUser ? `正在与 ${currentChatUser.name} 聊天` : 'Web聊天室' }}</span>
              <el-tag v-if="currentChatUser" :type="roleTagType(getUserRole(currentChatUser))" effect="light">
                {{ getUserRole(currentChatUser) }}
              </el-tag>
            </div>
            <div class="agent-selector">
              <el-radio-group v-model="selectedAgent" size="small" @change="selectAgent">
                <el-radio-button label="医生"></el-radio-button>
                <el-radio-button label="营养师"></el-radio-button>
                <el-radio-button label="运动知识专家"></el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="message-container">
            <div class="messages">
              <div 
                v-for="(msg, index) in messages" 
                :key="index"
                :class="{ 'received': msg.sender !== currentUser.id, 'sent': msg.sender === currentUser.id }"
              >
                <div v-if="msg.sender !== currentUser.id" class="avatar">
                  <img :src="getCurrentUser(msg.sender).avatar" />
                </div>
                <div class="message-content">
                  <div 
                    class="message-text" 
                    :class="msg.sender !== currentUser.id ? 'role-' + roleKey(getUserRole(getCurrentUser(msg.sender))) : ''"
                  >{{ msg.text }}</div>
                  <div class="message-time">{{ msg.time }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="chat-input">
            <el-input
              v-model="newMessage"
              placeholder="请输入消息..."
              clearable
              @keyup.enter="sendMessage"
            >
              <template #append>
                <el-button type="primary" class="send-btn" @click="sendMessage">发送</el-button>
              </template>
            </el-input>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChatRoom',
  data() {
    return {
      systemSubmenuOpen: false,
      activeTab: 'chat',
      selectedAgent: '医生',
      currentUser: {
        id: 1,
        name: '当前用户',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
      },
      currentChatUser: null,
      newMessage: '',
      onlineUsers: [
        {
          id: 1,
          name: '当前用户',
          status: '在线',
          avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
        },
        {
          id: 2,
          name: '医生',
          status: '在线',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
        },
        {
          id: 5,
          name: '营养师',
          status: '在线',
          avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
        },
        {
          id: 4,
          name: '运动知识专家',
          status: '在线',
          avatar: 'https://randomuser.me/api/portraits/women/12.jpg'
        }
      ],
      messages: []
    }
  },
  created() {
    // 初始化一些模拟对话
    this.messages = [
      {
        sender: 2,
        text: '您好，很高兴为您服务！请问有什么可以帮您的吗？',
        time: this.formatTime(new Date())
      },
      {
        sender: 1,
        text: '你好，我想咨询一下健身方面的问题',
        time: this.formatTime(new Date())
      },
      {
        sender: 2,
        text: '当然可以，请问您具体想了解哪方面的健身呢？',
        time: this.formatTime(new Date())
      }
    ];
    
    // 设置当前聊天用户为张医生
    this.currentChatUser = this.onlineUsers.find(user => user.id === 2);
  },
  methods: {
    toggleSubmenu(menu) {
      if (menu === 'system') {
        this.systemSubmenuOpen = !this.systemSubmenuOpen;
      }
    },
    selectAgent() {
      const mapping = {
        '医生': 2,
        '营养师': 5,
        '运动知识专家': 4
      }
      const user = this.onlineUsers.find(u => u.id === mapping[this.selectedAgent])
      if (user) this.selectUser(user)
    },
    selectUser(user) {
      this.currentChatUser = user;
      
      // 如果是新用户，则添加欢迎消息
      if (!this.messages.find(msg => msg.sender === user.id)) {
        this.messages.push({
          sender: 1,
          text: `你好，${user.name}！很高兴认识你。我是健康助手。`,
          time: this.formatTime(new Date())
        });
        
        this.messages.push({
          sender: user.id,
          text: `你好，我是${user.name}。有什么可以帮助你的吗？`,
          time: this.formatTime(new Date())
        });
      }
    },
    sendMessage() {
      if (this.newMessage.trim() === '') return;
      
      const message = {
        sender: this.currentUser.id,
        text: this.newMessage,
        time: this.formatTime(new Date())
      };
      
      this.messages.push(message);
      this.newMessage = '';
      
      // 模拟对方回复
      setTimeout(() => {
        const replies = [
          '好的，我明白了。',
          '您能详细说说吗？',
          '这是个好问题。',
          '谢谢您的分享。',
          '我会记下来的。',
          '确实如此。',
          '我同意您的看法。'
        ];
        
        const replyText = replies[Math.floor(Math.random() * replies.length)] + ' ' + this.newMessage.substring(0, Math.min(20, this.newMessage.length));
        
        this.messages.push({
          sender: this.currentChatUser.id,
          text: replyText,
          time: this.formatTime(new Date())
        });
      }, 1000);
    },
    getCurrentUser(userId) {
      return this.onlineUsers.find(user => user.id === userId);
    },
    getUserRole(user) {
      if (!user) return ''
      if (user.name.includes('医生')) return '医生'
      if (user.name.includes('营养师')) return '营养师'
      if (user.name.includes('健身') || user.name.includes('运动')) return '运动知识专家'
      return '专家'
    },
    roleTagType(role) {
      if (role === '医生') return 'danger'
      if (role === '营养师') return 'success'
      if (role === '运动知识专家') return 'warning'
      return 'info'
    },
    roleKey(role) {
      if (role === '医生') return 'doctor'
      if (role === '营养师') return 'nutritionist'
      if (role === '运动知识专家') return 'exercise'
      return 'expert'
    },
    formatTime(date) {
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    }
  }
}
</script>

<style scoped>
.chat-application {
  min-height: calc(100vh - 84px);
  background: linear-gradient(135deg, #f5f7fa 0%, #eef2f6 100%);
}
.main-content {
  padding: 20px;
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
}
.chat-area {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  padding-bottom: 8px;
}

.user-list {
  max-height: 400px;
  overflow-y: auto;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
  transition: background-color 0.3s;
}

.user-item:hover {
  background-color: #f9f9f9;
}

.user-item.active {
  background-color: #e6f7ff;
  border-left: 3px solid #1890ff;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
  object-fit: cover;
}

.user-info {
  flex: 1;
}

.user-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.user-status {
  font-size: 12px;
  color: #999;
}

.message-container {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: transparent;
  display: flex;
  flex-direction: column;
}

.messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.messages > div {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.message-content {
  max-width: 72%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.message-text {
  background-color: rgba(255,255,255,0.9);
  padding: 10px 14px;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  word-wrap: break-word;
  min-height: 32px;
  line-height: 1.5;
  border-left: 4px solid transparent;
}

.received .message-text {
  background-color: rgba(255,255,255,0.85);
  color: #2e3a4e;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  text-align: right;
}

.received .avatar {
  flex: 0 0 40px;
  margin-right: 8px;
  display: flex;
}
.received .avatar img {
  width: 40px;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.sent {
  display: flex;
  justify-content: flex-end;
}
.sent .message-content {
  align-items: flex-end;
}
.sent .message-text {
  background-color: var(--el-color-primary);
  color: #fff;
}

/* 角色色条 */
.role-doctor { border-left-color: var(--el-color-danger); }
.role-nutritionist { border-left-color: var(--el-color-success); }
.role-exercise { border-left-color: var(--el-color-warning); }
.role-expert { border-left-color: var(--el-color-info); }

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.chat-title { display: flex; gap: 8px; align-items: center; }
.agent-selector { }

.chat-input {
  margin-top: 8px;
}

@media (max-width: 900px) {
  .chat-area {
    grid-template-columns: 1fr;
  }
}
</style>
