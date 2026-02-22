  <template>
    <view class="container">
      <!-- 首页：显示历史会话和新建入口 -->
      <view class="home-view" v-if="!sessionType && !sessionId">
        <!-- 新建会话入口 -->
        <view class="new-session">
          <view class="section-title">开始新对话</view>
          <view class="type-list">
            <view class="type-item" @click="selectType('GUIDE')">
              <image src="/static/icon-guide.png" mode="aspectFit" class="type-icon"></image>
              <view class="type-info">
                <text class="type-name">智能导诊</text>
                <text class="type-desc">描述症状，推荐科室和医生</text>
              </view>
            </view>
            <view class="type-item" @click="selectType('CONSULT')">
              <image src="/static/icon-consult.png" mode="aspectFit" class="type-icon"></image>
              <view class="type-info">
                <text class="type-name">健康咨询</text>
                <text class="type-desc">日常健康问题咨询</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 历史会话列表 -->
        <view class="history-section" v-if="sessions.length > 0">
          <view class="section-title">历史会话</view>
          <view class="session-list">
            <view class="session-item" v-for="item in sessions" :key="item.id" @click="openSession(item)">
              <view class="session-info">
                <text class="session-type">{{ item.sessionTypeName }}</text>
                <text class="session-title">{{ item.title || '新会话' }}</text>
              </view>
              <view class="session-meta">
                <text class="session-time">{{ formatTime(item.createTime) }}</text>
                <text class="session-status" :class="{ ended: item.status === 0 }">
                  {{ item.status === 1 ? '进行中' : '已结束' }}
                </text>
              </view>
            </view>
          </view>
        </view>

        <!-- 空状态 -->
        <view class="empty-history" v-if="sessions.length === 0 && !loadingHistory">
          <text>暂无历史会话</text>
        </view>
      </view>

      <!-- 聊天区域 -->
      <scroll-view class="chat-area" scroll-y :scroll-top="scrollTop" v-if="sessionType || sessionId">
        <!-- 欢迎语 -->
        <view class="welcome-msg" v-if="messages.length === 0">
          <view class="ai-avatar">
            <image src="/static/ai-avatar.png" mode="aspectFill"></image>
          </view>
          <view class="welcome-text">
            <text v-if="sessionType === 'GUIDE'">您好，我是智能导诊助手。请描述您的症状，我会为您推荐合适的科室和医生。</text>
            <text v-else>您好，我是健康咨询助手。有什么健康问题可以问我，但请注意我的建议仅供参考，如有不适请及时就医。</text>
          </view>
        </view>

        <!-- 消息列表 -->
        <view class="message-list">
          <view class="message-item" v-for="(msg, index) in messages" :key="index" :class="msg.role">
            <view class="avatar">
              <image :src="msg.role === 'user' ? '/static/avatar-default.png' : '/static/ai-avatar.png'" mode="aspectFill"></image>
            </view>
            <view class="content">
              <text>{{ msg.content }}</text>
              <!-- 推荐科室 -->
              <view class="recommend" v-if="msg.recommendedDepartmentName">
                <view class="recommend-title">为您推荐：</view>
                <view class="recommend-item" @click="goRegister(msg)">
                  <text class="dept">{{ msg.recommendedDepartmentName }}</text>
                  <text class="doctor" v-if="msg.recommendedDoctorName">{{ msg.recommendedDoctorName }}</text>
                  <text class="go-btn">去挂号 ></text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 加载中 -->
        <view class="loading-msg" v-if="loading">
          <view class="avatar">
            <image src="/static/ai-avatar.png" mode="aspectFill"></image>
          </view>
          <view class="content">
            <text class="typing">正在思考中...</text>
          </view>
        </view>
      </scroll-view>

      <!-- 输入区域 -->
      <view class="input-area" v-if="sessionType || sessionId">
        <input class="input" v-model="inputText" placeholder="请输入您的问题..." :disabled="loading" @confirm="sendMessage" />
        <button class="send-btn" :disabled="!inputText.trim() || loading" @click="sendMessage">发送</button>
      </view>

      <!-- 返回按钮（聊天界面显示） -->
      <view class="back-btn" v-if="sessionType || sessionId" @click="goBack">
        <text>返回列表</text>
      </view>
    </view>
  </template>

  <script>
  import { aiChat, getAiSessions, getAiSessionDetail } from '@/api/ai'

  export default {
    data() {
      return {
        // 会话列表
        sessions: [],
        loadingHistory: false,
        // 当前会话
        sessionId: null,
        sessionType: '',
        messages: [],
        inputText: '',
        loading: false,
        scrollTop: 0
      }
    },
    onLoad(options) {
      // 如果传入sessionId，直接打开该会话
      if (options.sessionId) {
        this.sessionId = Number(options.sessionId)
        this.loadSession()
      } else if (options.type) {
        // 如果传入类型，直接开始新会话
        this.sessionType = options.type
      }
    },
    onShow() {
      // 如果不在聊天界面，加载历史会话
      if (!this.sessionType && !this.sessionId) {
        this.loadSessions()
      }
    },
    methods: {
      // 加载历史会话列表
      async loadSessions() {
        this.loadingHistory = true
        try {
          const res = await getAiSessions()
          if (res.code === 200) {
            this.sessions = res.data.sessions || []
          }
        } catch (err) {
          console.error('加载会话列表失败:', err)
        } finally {
          this.loadingHistory = false
        }
      },

      // 选择问诊类型（开始新会话）
      selectType(type) {
        this.sessionType = type
        this.sessionId = null
        this.messages = []
      },

      // 打开历史会话
      openSession(session) {
        this.sessionId = session.id
        this.sessionType = session.sessionType
        this.loadSession()
      },

      // 加载会话详情
      async loadSession() {
        try {
          const res = await getAiSessionDetail(this.sessionId)
          if (res.code === 200 && res.data.session) {
            const session = res.data.session
            this.sessionType = session.sessionType
            // 转换消息格式
            if (session.messages && session.messages.length > 0) {
              this.messages = session.messages.map(m => ({
                role: m.role === 'USER' ? 'user' : 'ai',
                content: m.content,
                recommendedDepartmentId: m.recommendedDepartmentId,
                recommendedDepartmentName: m.recommendedDepartmentName,
                recommendedDoctorId: m.recommendedDoctorId,
                recommendedDoctorName: m.recommendedDoctorName
              }))
            }
            this.scrollToBottom()
          }
        } catch (err) {
          console.error('加载会话失败:', err)
        }
      },

      // 返回列表
      goBack() {
        this.sessionId = null
        this.sessionType = ''
        this.messages = []
        this.inputText = ''
        this.loadSessions()
      },

      // 发送消息
      async sendMessage() {
        const text = this.inputText.trim()
        if (!text || this.loading) return

        // 添加用户消息
        this.messages.push({ role: 'user', content: text })
        this.inputText = ''
        this.scrollToBottom()

        // 调用AI接口
        this.loading = true
        try {
          const res = await aiChat({
            sessionId: this.sessionId,
            sessionType: this.sessionType,
            message: text
          })

          if (res.code === 200 && res.data.chat) {
            const chat = res.data.chat
            // 保存sessionId
            if (!this.sessionId) {
              this.sessionId = chat.sessionId
            }
            // 添加AI回复
            this.messages.push({
              role: 'ai',
              content: chat.reply,
              recommendedDepartmentId: chat.recommendedDepartmentId,
              recommendedDepartmentName: chat.recommendedDepartmentName,
              recommendedDoctorId: chat.recommendedDoctorId,
              recommendedDoctorName: chat.recommendedDoctorName
            })
          } else {
            uni.showToast({ title: res.message || '请求失败', icon: 'none' })
          }
        } catch (err) {
          console.error('AI对话失败:', err)
          uni.showToast({ title: '网络错误，请重试', icon: 'none' })
        } finally {
          this.loading = false
          this.scrollToBottom()
        }
      },

      // 滚动到底部
      scrollToBottom() {
        this.$nextTick(() => {
          this.scrollTop = this.scrollTop + 9999
        })
      },

      // 去挂号
      goRegister(msg) {
        if (msg.recommendedDepartmentId) {
          uni.navigateTo({
            url: `/pages/doctor/index?departmentId=${msg.recommendedDepartmentId}`
          })
        } else {
          uni.showToast({
            title: '请手动选择' + (msg.recommendedDepartmentName || '科室'),
            icon: 'none',
            duration: 1500
          })
          setTimeout(() => {
            uni.navigateTo({
              url: '/pages/department/index'
            })
          }, 500)
        }
      },

      // 格式化时间
      formatTime(timeStr) {
        if (!timeStr) return ''
        const date = new Date(timeStr)
        const now = new Date()
        const diff = now - date

        // 今天内显示时分
        if (diff < 24 * 60 * 60 * 1000 && date.getDate() === now.getDate()) {
          return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        }
        // 昨天
        const yesterday = new Date(now)
        yesterday.setDate(yesterday.getDate() - 1)
        if (date.getDate() === yesterday.getDate()) {
          return '昨天'
        }
        // 其他显示日期
        return `${date.getMonth() + 1}/${date.getDate()}`
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .container {
    min-height: 100vh;
    background: #F5F5F5;
    display: flex;
    flex-direction: column;
  }

  .home-view {
    flex: 1;
    padding: 20rpx;
  }

  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
    padding-left: 10rpx;
  }

  .new-session {
    margin-bottom: 30rpx;

    .type-list {
      .type-item {
        display: flex;
        align-items: center;
        background: #FFFFFF;
        border-radius: 16rpx;
        padding: 30rpx;
        margin-bottom: 20rpx;

        .type-icon {
          width: 80rpx;
          height: 80rpx;
        }

        .type-info {
          margin-left: 24rpx;

          .type-name {
            font-size: 30rpx;
            font-weight: bold;
            color: #333;
            display: block;
          }

          .type-desc {
            font-size: 24rpx;
            color: #999;
            margin-top: 8rpx;
            display: block;
          }
        }
      }
    }
  }

  .history-section {
    .session-list {
      .session-item {
        background: #FFFFFF;
        border-radius: 12rpx;
        padding: 24rpx;
        margin-bottom: 16rpx;

        .session-info {
          display: flex;
          align-items: center;
          margin-bottom: 12rpx;

          .session-type {
            font-size: 22rpx;
            color: #1890FF;
            background: #E6F7FF;
            padding: 4rpx 12rpx;
            border-radius: 4rpx;
            margin-right: 16rpx;
          }

          .session-title {
            font-size: 28rpx;
            color: #333;
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }

        .session-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .session-time {
            font-size: 24rpx;
            color: #999;
          }

          .session-status {
            font-size: 22rpx;
            color: #52C41A;

            &.ended {
              color: #999;
            }
          }
        }
      }
    }
  }

  .empty-history {
    text-align: center;
    padding: 60rpx;
    color: #999;
    font-size: 28rpx;
  }

  .chat-area {
    flex: 1;
    padding: 20rpx;
    padding-bottom: 180rpx;
    padding-top: 80rpx;
  }

  .welcome-msg {
    display: flex;
    padding: 20rpx;

    .ai-avatar {
      width: 80rpx;
      height: 80rpx;
      flex-shrink: 0;

      image {
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }
    }

    .welcome-text {
      margin-left: 20rpx;
      background: #FFFFFF;
      padding: 24rpx;
      border-radius: 16rpx;
      font-size: 28rpx;
      color: #333;
      line-height: 1.6;
    }
  }

  .message-list {
    .message-item {
      display: flex;
      padding: 20rpx;

      &.user {
        flex-direction: row-reverse;

        .content {
          background: #1890FF;
          color: #FFFFFF;
          margin-right: 20rpx;
          margin-left: 100rpx;
        }
      }

      &.ai {
        .content {
          background: #FFFFFF;
          color: #333;
          margin-left: 20rpx;
          margin-right: 100rpx;
        }
      }

      .avatar {
        width: 80rpx;
        height: 80rpx;
        flex-shrink: 0;

        image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
      }

      .content {
        padding: 24rpx;
        border-radius: 16rpx;
        font-size: 28rpx;
        line-height: 1.6;

        .recommend {
          margin-top: 20rpx;
          padding-top: 20rpx;
          border-top: 1rpx solid #F0F0F0;

          .recommend-title {
            font-size: 26rpx;
            color: #666;
            margin-bottom: 16rpx;
          }

          .recommend-item {
            display: flex;
            align-items: center;
            background: #E6F7FF;
            padding: 16rpx 20rpx;
            border-radius: 8rpx;

            .dept {
              font-size: 28rpx;
              color: #1890FF;
              font-weight: bold;
            }

            .doctor {
              font-size: 26rpx;
              color: #666;
              margin-left: 16rpx;
            }

            .go-btn {
              font-size: 24rpx;
              color: #1890FF;
              margin-left: auto;
            }
          }
        }
      }
    }
  }

  .loading-msg {
    display: flex;
    padding: 20rpx;

    .avatar {
      width: 80rpx;
      height: 80rpx;
      flex-shrink: 0;

      image {
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }
    }

    .content {
      margin-left: 20rpx;
      background: #FFFFFF;
      padding: 24rpx;
      border-radius: 16rpx;

      .typing {
        font-size: 28rpx;
        color: #999;
      }
    }
  }

  .input-area {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    padding: 20rpx;
    background: #FFFFFF;
    border-top: 1rpx solid #E5E5E5;

    .input {
      flex: 1;
      height: 72rpx;
      background: #F5F5F5;
      border-radius: 36rpx;
      padding: 0 30rpx;
      font-size: 28rpx;
    }

    .send-btn {
      width: 120rpx;
      height: 72rpx;
      line-height: 72rpx;
      background: #1890FF;
      color: #FFFFFF;
      font-size: 28rpx;
      border-radius: 36rpx;
      margin-left: 20rpx;
      padding: 0;

      &[disabled] {
        background: #CCCCCC;
      }

      &::after {
        border: none;
      }
    }
  }

  .back-btn {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 70rpx;
    line-height: 70rpx;
    background: #FFFFFF;
    text-align: center;
    border-bottom: 1rpx solid #E5E5E5;
    z-index: 100;

    text {
      font-size: 28rpx;
      color: #1890FF;
    }
  }
  </style>