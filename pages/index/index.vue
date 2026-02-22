  <template>
    <view class="index-container">
      <!-- 顶部用户信息 -->
      <view class="header">
        <view class="user-info" @click="goProfile">
          <image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
          <view class="info">
            <text class="name">{{ userInfo.realName || '未登录' }}</text>
            <text class="phone">{{ userInfo.phone || '点击登录' }}</text>
          </view>
          <view class="message-icon" @click.stop="goMessage">
            <text class="icon">🔔</text>
            <view class="badge" v-if="unreadCount > 0">{{ unreadCount > 99 ? '99+' : unreadCount }}</view>
          </view>
        </view>
      </view>

      <!-- 快捷服务 -->
      <view class="section menu-section">
        <view class="section-header">
          <text class="section-title">快捷服务</text>
        </view>
        <view class="menu-grid">
          <view class="menu-item" @click="goPage('/pages/department/index')">
            <view class="icon-wrapper" style="background: linear-gradient(135deg, #1890FF, #36CFC9);">
              <text class="icon">🏥</text>
            </view>
            <text class="text">预约挂号</text>
          </view>
          <view class="menu-item" @click="goPage('/pages/my-registration/index')">
            <view class="icon-wrapper" style="background: linear-gradient(135deg, #FA8C16, #FADB14);">
              <text class="icon">📋</text>
            </view>
            <text class="text">我的挂号</text>
          </view>
          <view class="menu-item" @click="goPage('/pages/medical-record/index')">
            <view class="icon-wrapper" style="background: linear-gradient(135deg, #52C41A, #95DE64);">
              <text class="icon">📄</text>
            </view>
            <text class="text">我的病历</text>
          </view>
          <view class="menu-item" @click="goPage('/pages/ai-consultation/index')">
            <view class="icon-wrapper" style="background: linear-gradient(135deg, #722ED1, #B37FEB);">
              <text class="icon">🤖</text>
            </view>
            <text class="text">AI问诊</text>
          </view>
        </view>
      </view>

      <!-- 科室导航 -->
      <view class="section">
        <view class="section-header">
          <text class="section-title">科室导航</text>
          <text class="section-more" @click="goPage('/pages/department/index')">全部科室 ></text>
        </view>
        <view class="department-grid">
          <view
            class="department-item"
            v-for="dept in departments"
            :key="dept.id"
            @click="goDepartment(dept.id)"
          >
            <view class="dept-icon" :style="{ background: dept.color }">
              <text>{{ dept.icon }}</text>
            </view>
            <text class="dept-name">{{ dept.name }}</text>
          </view>
        </view>
      </view>

      <!-- 统计卡片 -->
      <view class="section stats-section">
        <view class="section-header">
          <text class="section-title">医院概况</text>
        </view>
        <view class="stats-grid">
          <view class="stats-item">
            <text class="stats-value">{{ stats.todayAppointments }}</text>
            <text class="stats-label">今日预约</text>
          </view>
          <view class="stats-item">
            <text class="stats-value">{{ stats.totalPatients }}</text>
            <text class="stats-label">累计患者</text>
          </view>
          <view class="stats-item">
            <text class="stats-value">{{ stats.totalDoctors }}</text>
            <text class="stats-label">医生团队</text>
          </view>
          <view class="stats-item">
            <text class="stats-value">{{ departmentCount }}</text>
            <text class="stats-label">开放科室</text>
          </view>
        </view>
      </view>

      <!-- 医院公告 -->
      <view class="section notice-section">
        <view class="section-header">
          <text class="section-title">📢 医院公告</text>
        </view>
        <view class="notice-list">
          <view class="notice-item" v-for="item in announcements" :key="item.id">
            <text class="dot"></text>
            <text class="content">{{ item.title }}</text>
            <text class="time">{{ formatDate(item.createTime) }}</text>
          </view>
          <view class="notice-item" v-if="announcements.length === 0">
            <text class="dot"></text>
            <text class="content">欢迎使用智慧医院预约挂号系统</text>
          </view>
        </view>
      </view>

      <!-- 底部留白 -->
      <view class="footer-space"></view>
    </view>
  </template>

  <script>
  import { getAnnouncements } from '@/api/announcement'
  import { getStats } from '@/api/dashboard'
  import { getDepartmentList } from '@/api/department'

  export default {
    data() {
      return {
        userInfo: {},
        unreadCount: 0,
        stats: {
          todayAppointments: 0,
          totalPatients: 0,
          totalDoctors: 0,
          pendingCount: 0
        },
        departmentCount: 0,
        departments: [],
        announcements: [],
        deptConfig: {
          '内科': { icon: '🫀', color: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)' },
          '外科': { icon: '🩺', color: 'linear-gradient(135deg, #4ECDC4, #7BDDD5)' },
          '儿科': { icon: '👶', color: 'linear-gradient(135deg, #FFE66D, #FFF0A5)' },
          '妇科': { icon: '👩', color: 'linear-gradient(135deg, #FF9FF3, #FFB8F8)' },
          '骨科': { icon: '🦴', color: 'linear-gradient(135deg, #54A0FF, #82BFFF)' },
          '眼科': { icon: '👁️', color: 'linear-gradient(135deg, #5F27CD, #8B5CF6)' },
          '口腔科': { icon: '🦷', color: 'linear-gradient(135deg, #00D2D3, #54E5E5)' },
          '皮肤科': { icon: '🧴', color: 'linear-gradient(135deg, #FF9F43, #FFBE76)' }
        },
        defaultDeptConfig: { icon: '🏥', color: 'linear-gradient(135deg, #1890FF, #69C0FF)' }
      }
    },
    onShow() {
      this.userInfo = uni.getStorageSync('userInfo') || {}
      this.loadData()
    },
    methods: {
      loadData() {
        this.loadStats()
        this.loadDepartments()
        this.loadAnnouncements()
      },

      async loadStats() {
        try {
          const res = await getStats()
          if (res.code === 200) {
            this.stats = res.data.stats || this.stats
          }
        } catch (err) {
          console.error('加载统计数据失败:', err)
        }
      },

      async loadDepartments() {
        try {
          const res = await getDepartmentList()
          if (res.code === 200) {
            const list = res.data.departments || res.data.list || []
            this.departmentCount = list.length
            this.departments = list.slice(0, 8).map(dept => {
              const config = this.deptConfig[dept.name] || this.defaultDeptConfig
              return { ...dept, icon: config.icon, color: config.color }
            })
          }
        } catch (err) {
          console.error('加载科室失败:', err)
        }
      },

      async loadAnnouncements() {
        try {
          const res = await getAnnouncements(5)
          if (res.code === 200) {
            this.announcements = res.data.announcements || []
          }
        } catch (err) {
          console.error('加载公告失败:', err)
        }
      },

      formatDate(dateStr) {
        if (!dateStr) return ''
        return dateStr.substring(5, 10)
      },

      goDepartment(deptId) {
        uni.navigateTo({ url: `/pages/doctor/index?departmentId=${deptId}` })
      },

      goMessage() {
        const token = uni.getStorageSync('token')
        if (!token) {
          uni.showToast({ title: '请先登录', icon: 'none' })
          setTimeout(() => uni.navigateTo({ url: '/pages/login/index' }), 1500)
          return
        }
        uni.navigateTo({ url: '/pages/message/index' })
      },

      goPage(url) {
        const needLogin = ['/pages/my-registration/index', '/pages/medical-record/index', '/pages/ai-consultation/index']
        if (needLogin.includes(url)) {
          const token = uni.getStorageSync('token')
          if (!token) {
            uni.showToast({ title: '请先登录', icon: 'none' })
            setTimeout(() => uni.navigateTo({ url: '/pages/login/index' }), 1500)
            return
          }
        }
        if (url === '/pages/my-registration/index') {
          uni.switchTab({ url })
        } else {
          uni.navigateTo({ url })
        }
      },

      goProfile() {
        const token = uni.getStorageSync('token')
        if (!token) {
          uni.navigateTo({ url: '/pages/login/index' })
        } else {
          uni.switchTab({ url: '/pages/profile/index' })
        }
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .index-container {
    min-height: 100vh;
    background: #F5F7FA;
  }

  .header {
    background: linear-gradient(135deg, #1890FF 0%, #36CFC9 100%);
    padding: 40rpx 30rpx 50rpx;
    padding-top: calc(40rpx + var(--status-bar-height, 0px));

    .user-info {
      display: flex;
      align-items: center;

      .avatar {
        width: 100rpx;
        height: 100rpx;
        border-radius: 50%;
        border: 4rpx solid rgba(255, 255, 255, 0.5);
      }

      .info {
        flex: 1;
        margin-left: 24rpx;

        .name {
          font-size: 36rpx;
          color: #FFFFFF;
          font-weight: bold;
          display: block;
        }

        .phone {
          font-size: 26rpx;
          color: rgba(255, 255, 255, 0.8);
          margin-top: 8rpx;
          display: block;
        }
      }

      .message-icon {
        position: relative;
        padding: 16rpx;

        .icon { font-size: 44rpx; }

        .badge {
          position: absolute;
          top: 8rpx;
          right: 8rpx;
          min-width: 32rpx;
          height: 32rpx;
          background: #FF4D4F;
          border-radius: 16rpx;
          font-size: 20rpx;
          color: #fff;
          text-align: center;
          line-height: 32rpx;
          padding: 0 8rpx;
        }
      }
    }
  }

  .section {
    background: #FFFFFF;
    margin: 20rpx;
    border-radius: 20rpx;
    padding: 30rpx;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24rpx;

      .section-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
      }

      .section-more {
        font-size: 26rpx;
        color: #999;
      }
    }
  }

  .menu-section {
    margin-top: -30rpx;

    .menu-grid {
      display: flex;
      justify-content: space-around;

      .menu-item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .icon-wrapper {
          width: 100rpx;
          height: 100rpx;
          border-radius: 24rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8rpx 16rpx rgba(0, 0, 0, 0.1);

          .icon { font-size: 48rpx; }
        }

        .text {
          font-size: 26rpx;
          color: #333;
          margin-top: 16rpx;
        }
      }
    }
  }

  .department-grid {
    display: flex;
    flex-wrap: wrap;

    .department-item {
      width: 25%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 24rpx;

      .dept-icon {
        width: 90rpx;
        height: 90rpx;
        border-radius: 20rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 40rpx;
      }

      .dept-name {
        font-size: 26rpx;
        color: #666;
        margin-top: 12rpx;
        text-align: center;
      }
    }
  }

  /* 统计卡片 */
  .stats-section {
    .stats-grid {
      display: flex;
      justify-content: space-around;
      background: linear-gradient(135deg, #E6F7FF 0%, #F0F5FF 100%);
      border-radius: 16rpx;
      padding: 30rpx 20rpx;

      .stats-item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .stats-value {
          font-size: 44rpx;
          font-weight: bold;
          color: #1890FF;
        }

        .stats-label {
          font-size: 24rpx;
          color: #666;
          margin-top: 8rpx;
        }
      }
    }
  }

  .notice-section {
    .notice-list {
      .notice-item {
        display: flex;
        align-items: center;
        padding: 20rpx 0;
        border-bottom: 1rpx solid #F5F5F5;

        &:last-child { border-bottom: none; }

        .dot {
          width: 12rpx;
          height: 12rpx;
          background: #1890FF;
          border-radius: 50%;
          margin-right: 16rpx;
          flex-shrink: 0;
        }

        .content {
          flex: 1;
          font-size: 28rpx;
          color: #666;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .time {
          font-size: 24rpx;
          color: #BFBFBF;
          margin-left: 16rpx;
        }
      }
    }
  }

  .footer-space {
    height: 40rpx;
  }
  </style>