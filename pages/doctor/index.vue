  <template>
    <view class="doctor-container">
      <!-- 科室名称 -->
      <view class="header">
        <text class="title">{{ departmentName }}</text>
      </view>

      <!-- 医生列表 -->
      <view class="doctor-list">
        <view
          class="doctor-item"
          v-for="item in doctorList"
          :key="item.id"
          @click="goSchedule(item)"
        >
          <view class="avatar-wrapper">
            <image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
          </view>
          <view class="info">
            <view class="name-row">
              <text class="name">{{ item.realName }}</text>
              <text class="title">{{ item.title }}</text>
            </view>
            <text class="specialty">{{ item.specialty || '暂无专长介绍' }}</text>
            <view class="fee-row">
              <text class="fee">¥{{ item.registrationFee || 0 }}</text>
              <text class="fee-label">挂号费</text>
            </view>
          </view>
          <text class="arrow">›</text>
        </view>
      </view>

      <view class="empty" v-if="!loading && doctorList.length === 0">
        <text>该科室暂无医生</text>
      </view>

      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
  </template>

  <script>
  import { getDoctorList } from '@/api/doctor'

  export default {
    data() {
      return {
        departmentId: null,
        departmentName: '',
        doctorList: [],
        loading: false
      }
    },
    onLoad(options) {
      this.departmentId = options.departmentId
      this.departmentName = decodeURIComponent(options.departmentName || '')
      this.loadData()
    },
    methods: {
      // 加载医生列表
      async loadData() {
        this.loading = true
        try {
          const res = await getDoctorList(this.departmentId)
          this.doctorList = res.data.doctors || []
        } catch (err) {
          console.error('加载医生列表失败:', err)
        } finally {
          this.loading = false
        }
      },

      // 跳转排班选择
      goSchedule(item) {
        uni.navigateTo({
          url: '/pages/schedule/index?doctorId=' + item.id + '&doctorName=' + item.realName
        })
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .doctor-container {
    min-height: 100vh;
    background: #F5F5F5;
  }

  .header {
    background: #FFFFFF;
    padding: 30rpx;
    margin-bottom: 20rpx;

    .title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
    }
  }

  .doctor-list {
    padding: 0 20rpx;

    .doctor-item {
      display: flex;
      align-items: center;
      background: #FFFFFF;
      border-radius: 16rpx;
      padding: 30rpx;
      margin-bottom: 20rpx;

      .avatar-wrapper {
        .avatar {
          width: 120rpx;
          height: 120rpx;
          border-radius: 50%;
          background: #F5F5F5;
        }
      }

      .info {
        flex: 1;
        margin-left: 24rpx;

        .name-row {
          display: flex;
          align-items: center;

          .name {
            font-size: 32rpx;
            font-weight: bold;
            color: #333;
          }

          .title {
            font-size: 24rpx;
            color: #1890FF;
            background: #E6F7FF;
            padding: 4rpx 12rpx;
            border-radius: 4rpx;
            margin-left: 16rpx;
          }
        }

        .specialty {
          font-size: 26rpx;
          color: #666;
          margin-top: 12rpx;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .fee-row {
          margin-top: 12rpx;

          .fee {
            font-size: 32rpx;
            color: #FF6B35;
            font-weight: bold;
          }

          .fee-label {
            font-size: 24rpx;
            color: #999;
            margin-left: 8rpx;
          }
        }
      }

      .arrow {
        font-size: 40rpx;
        color: #CCC;
      }
    }
  }

  .empty, .loading {
    text-align: center;
    padding: 100rpx 0;
    color: #999;
    font-size: 28rpx;
  }
  </style>