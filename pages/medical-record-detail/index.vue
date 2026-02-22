  <template>
    <view class="container">
      <view class="detail-card" v-if="record">
        <!-- 头部信息 -->
        <view class="header">
          <view class="dept-info">
            <text class="department">{{ record.departmentName }}</text>
            <text class="doctor">{{ record.doctorName }} 医生</text>
          </view>
          <text class="date">{{ formatDateTime(record.visitTime) }}</text>
        </view>

        <!-- 患者信息 -->
        <view class="section">
          <view class="section-title">患者信息</view>
          <view class="info-row">
            <text class="label">姓名：</text>
            <text class="value">{{ record.patientName }}</text>
          </view>
          <view class="info-row" v-if="record.patientGender">
            <text class="label">性别：</text>
            <text class="value">{{ record.patientGender === 'MALE' ? '男' : '女' }}</text>
          </view>
          <view class="info-row" v-if="record.patientAge">
            <text class="label">年龄：</text>
            <text class="value">{{ record.patientAge }}岁</text>
          </view>
        </view>

        <!-- 主诉 -->
        <view class="section" v-if="record.chiefComplaint">
          <view class="section-title">主诉</view>
          <view class="content">{{ record.chiefComplaint }}</view>
        </view>

        <!-- 现病史 -->
        <view class="section" v-if="record.presentIllness">
          <view class="section-title">现病史</view>
          <view class="content">{{ record.presentIllness }}</view>
        </view>

        <!-- 诊断结果 -->
        <view class="section">
          <view class="section-title">诊断结果</view>
          <view class="content highlight">{{ record.diagnosis || '暂无' }}</view>
        </view>

        <!-- 处方 -->
        <view class="section" v-if="record.prescription">
          <view class="section-title">处方</view>
          <view class="content">{{ record.prescription }}</view>
        </view>

        <!-- 医嘱 -->
        <view class="section" v-if="record.advice">
          <view class="section-title">医嘱</view>
          <view class="content">{{ record.advice }}</view>
        </view>
      </view>

      <!-- 加载中 -->
      <view class="loading" v-if="loading">
        <text>加载中...</text>
      </view>
    </view>
  </template>

  <script>
  import { getMedicalRecordDetail } from '@/api/medical-record'

  export default {
    data() {
      return {
        loading: false,
        recordId: null,
        record: null
      }
    },
    onLoad(options) {
      if (options.id) {
        this.recordId = options.id
        this.loadDetail()
      }
    },
    methods: {
      // 加载病历详情
      async loadDetail() {
        this.loading = true
        try {
          const res = await getMedicalRecordDetail(this.recordId)
          if (res.code === 200) {
            this.record = res.data.record
          } else {
            uni.showToast({ title: res.message || '获取失败', icon: 'none' })
          }
        } catch (err) {
          console.error('获取病历详情失败:', err)
          uni.showToast({ title: '获取失败', icon: 'none' })
        } finally {
          this.loading = false
        }
      },

      // 格式化日期时间
      formatDateTime(dateStr) {
        if (!dateStr) return ''
        const date = new Date(dateStr)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        const hour = String(date.getHours()).padStart(2, '0')
        const minute = String(date.getMinutes()).padStart(2, '0')
        return `${year}-${month}-${day} ${hour}:${minute}`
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

  .detail-card {
    background: #FFFFFF;
    border-radius: 16rpx;
    overflow: hidden;

    .header {
      background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);
      padding: 30rpx;

      .dept-info {
        display: flex;
        align-items: center;
        margin-bottom: 12rpx;

        .department {
          font-size: 36rpx;
          font-weight: bold;
          color: #FFFFFF;
          margin-right: 20rpx;
        }

        .doctor {
          font-size: 28rpx;
          color: rgba(255, 255, 255, 0.9);
        }
      }

      .date {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.8);
      }
    }

    .section {
      padding: 30rpx;
      border-bottom: 1rpx solid #F5F5F5;

      &:last-child {
        border-bottom: none;
      }

      .section-title {
        font-size: 30rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 20rpx;
        padding-left: 16rpx;
        border-left: 6rpx solid #1890FF;
      }

      .info-row {
        display: flex;
        margin-bottom: 12rpx;

        &:last-child {
          margin-bottom: 0;
        }

        .label {
          font-size: 28rpx;
          color: #999;
          width: 120rpx;
        }

        .value {
          font-size: 28rpx;
          color: #333;
        }
      }

      .content {
        font-size: 28rpx;
        color: #666;
        line-height: 1.6;
      }

      .highlight {
        color: #1890FF;
        font-weight: bold;
      }
    }
  }

  .loading {
    text-align: center;
    padding: 100rpx;

    text {
      font-size: 28rpx;
      color: #999;
    }
  }
  </style>