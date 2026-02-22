  <template>
    <view class="department-container">
      <view class="department-list">
        <view
          class="department-item"
          v-for="item in departmentList"
          :key="item.id"
          @click="goDoctor(item)"
        >
          <view class="icon-wrapper">
            <text class="icon">🏥</text>
          </view>
          <view class="info">
            <text class="name">{{ item.name }}</text>
            <text class="desc">{{ item.description || '暂无简介' }}</text>
          </view>
          <text class="arrow">›</text>
        </view>
      </view>

      <view class="empty" v-if="!loading && departmentList.length === 0">
        <text>暂无科室数据</text>
      </view>

      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
  </template>

  <script>
  import { getDepartmentList } from '@/api/department'

  export default {
    data() {
      return {
        departmentList: [],
        loading: false
      }
    },
    onLoad() {
      this.loadData()
    },
    methods: {
      // 加载科室列表
      async loadData() {
        this.loading = true
        try {
          const res = await getDepartmentList()
          this.departmentList = res.data.departments || []
        } catch (err) {
          console.error('加载科室列表失败:', err)
        } finally {
          this.loading = false
        }
      },

      // 跳转医生列表
      goDoctor(item) {
        uni.navigateTo({
          url: '/pages/doctor/index?departmentId=' + item.id + '&departmentName=' + item.name
        })
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .department-container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 20rpx;
  }

  .department-list {
    .department-item {
      display: flex;
      align-items: center;
      background: #FFFFFF;
      border-radius: 16rpx;
      padding: 30rpx;
      margin-bottom: 20rpx;

      .icon-wrapper {
        width: 80rpx;
        height: 80rpx;
        background: #E6F7FF;
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;

        .icon {
          font-size: 40rpx;
        }
      }

      .info {
        flex: 1;
        margin-left: 24rpx;

        .name {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
          display: block;
        }

        .desc {
          font-size: 26rpx;
          color: #999;
          margin-top: 8rpx;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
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