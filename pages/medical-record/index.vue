  <template>
    <view class="container">
      <!-- 空状态 -->
      <view class="empty" v-if="!loading && records.length === 0">
        <image src="/static/empty.png" mode="aspectFit" class="empty-img"></image>
        <text class="empty-text">暂无病历记录</text>
      </view>

      <!-- 病历列表 -->
      <view class="record-list" v-else>
        <view class="record-item" v-for="item in records" :key="item.id" @click="goDetail(item.id)">
          <view class="record-header">
            <text class="department">{{ item.departmentName }}</text>
            <text class="date">{{ formatDate(item.visitTime) }}</text>
          </view>
          <view class="record-body">
            <view class="info-row">
              <text class="label">就诊医生：</text>
              <text class="value">{{ item.doctorName }}</text>
            </view>
            <view class="info-row">
              <text class="label">诊断结果：</text>
              <text class="value diagnosis">{{ item.diagnosis || '暂无' }}</text>
            </view>
          </view>
          <view class="record-footer">
            <text class="view-detail">查看详情 ></text>
          </view>
        </view>
      </view>

      <!-- 加载中 -->
      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
  </template>

  <script>
  import { getMyMedicalRecords } from '@/api/medical-record'

  export default {
    data() {
      return {
        loading: false,
        records: []
      }
    },
    onShow() {
      this.loadRecords()
    },
    methods: {
      // 加载病历列表
      async loadRecords() {
        const token = uni.getStorageSync('token')
        if (!token) {
          uni.showToast({ title: '请先登录', icon: 'none' })
          setTimeout(() => {
            uni.navigateTo({ url: '/pages/login/index' })
          }, 1500)
          return
        }

        this.loading = true
        try {
          const res = await getMyMedicalRecords()
          if (res.code === 200) {
            this.records = res.data.records || []
          } else {
            uni.showToast({ title: res.message || '获取失败', icon: 'none' })
          }
        } catch (err) {
          console.error('获取病历列表失败:', err)
          uni.showToast({ title: '获取失败', icon: 'none' })
        } finally {
          this.loading = false
        }
      },

      // 格式化日期
      formatDate(dateStr) {
        if (!dateStr) return ''
        const date = new Date(dateStr)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
      },

      // 查看详情
      goDetail(id) {
        uni.navigateTo({ url: `/pages/medical-record-detail/index?id=${id}` })
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 20rpx;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 200rpx;

    .empty-img {
      width: 200rpx;
      height: 200rpx;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 28rpx;
      color: #999;
      margin-top: 20rpx;
    }
  }

  .record-list {
    .record-item {
      background: #FFFFFF;
      border-radius: 16rpx;
      margin-bottom: 20rpx;
      overflow: hidden;

      .record-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24rpx 30rpx;
        background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);

        .department {
          font-size: 32rpx;
          font-weight: bold;
          color: #FFFFFF;
        }

        .date {
          font-size: 24rpx;
          color: rgba(255, 255, 255, 0.8);
        }
      }

      .record-body {
        padding: 24rpx 30rpx;

        .info-row {
          display: flex;
          margin-bottom: 16rpx;

          &:last-child {
            margin-bottom: 0;
          }

          .label {
            font-size: 28rpx;
            color: #999;
            width: 160rpx;
            flex-shrink: 0;
          }

          .value {
            font-size: 28rpx;
            color: #333;
            flex: 1;
          }

          .diagnosis {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }

      .record-footer {
        padding: 20rpx 30rpx;
        border-top: 1rpx solid #F5F5F5;
        text-align: right;

        .view-detail {
          font-size: 26rpx;
          color: #1890FF;
        }
      }
    }
  }

  .loading {
    text-align: center;
    padding: 40rpx;

    text {
      font-size: 28rpx;
      color: #999;
    }
  }
  </style>