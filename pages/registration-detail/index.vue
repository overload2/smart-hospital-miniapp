  <template>
  	<view class="detail-container">
  		<!-- 状态卡片 -->
  		<view class="status-card" :class="statusClass">
  			<text class="status-text">{{ registration.statusName }}</text>
  			<text class="status-tip">{{ statusTip }}</text>
  		</view>

  		<!-- 挂号信息 -->
  		<view class="info-card">
  			<view class="card-title">挂号信息</view>
  			<view class="info-list">
  				<view class="info-item">
  					<text class="label">挂号单号</text>
  					<text class="value">{{ registration.registrationNo }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">就诊科室</text>
  					<text class="value">{{ registration.departmentName }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">就诊医生</text>
  					<text class="value">{{ registration.doctorName }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">就诊日期</text>
  					<text class="value">{{ registration.registrationDate }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">就诊时段</text>
  					<text class="value">{{ registration.timeSlotName }} {{ registration.timeRange }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">排队号码</text>
  					<text class="value highlight">{{ registration.queueNumber }}号</text>
  				</view>
  				<view class="info-item">
  					<text class="label">挂号费用</text>
  					<text class="value fee">¥{{ registration.registrationFee }}</text>
  				</view>
  				<view class="info-item">
  					<text class="label">支付状态</text>
  					<text class="value">{{ registration.paymentStatusName }}</text>
  				</view>
  				<view class="info-item" v-if="registration.symptom">
  					<text class="label">症状描述</text>
  					<text class="value">{{ registration.symptom }}</text>
  				</view>
  			</view>
  		</view>

  		<!-- 操作按钮 -->
  		<view class="action-bar" v-if="canCancel || canPay">
  			<button class="btn-pay" v-if="canPay" @click="handlePay">去支付</button>
  			<button class="btn-cancel" v-if="canCancel" @click="handleCancel">取消挂号</button>
  		</view>
  	</view>
  </template>

  <script>
  import { getRegistrationDetail, cancelRegistration, payRegistration } from '@/api/registration'

  	export default {
  		data() {
  			return {
  				id: null,
  				registration: {}
  			}
  		},
  		computed: {
  			statusClass() {
  				const status = this.registration.status
  				if (status === 'PENDING') return 'pending'
  				if (status === 'CONSULTING') return 'consulting'
  				if (status === 'COMPLETED') return 'completed'
  				if (status === 'CANCELLED') return 'cancelled'
  				return ''
  			},
  			statusTip() {
  				const status = this.registration.status
  				const paymentStatus = this.registration.paymentStatus
  				if (status === 'PENDING' && paymentStatus === 'PENDING') {
  					return '请尽快完成支付'
  				}
  				if (status === 'PENDING' && paymentStatus === 'PAID') {
  					return '请按时到医院就诊'
  				}
  				if (status === 'CONSULTING') return '正在就诊中'
  				if (status === 'COMPLETED') return '就诊已完成'
  				if (status === 'CANCELLED') return '挂号已取消'
  				return ''
  			},
  			canCancel() {
  				const status = this.registration.status
  				return status === 'PENDING'
  			},
  			canPay() {
  				const status = this.registration.status
  				const paymentStatus = this.registration.paymentStatus
  				return status === 'PENDING' && paymentStatus === 'PENDING'
  			}
  		},
  		onLoad(options) {
  			this.id = options.id
  			this.loadDetail()
  		},
  		methods: {

  			// 去支付
  async handlePay() {
    uni.showModal({
      title: '确认支付',
      content: '确认支付 ¥' + this.registration.registrationFee + ' 吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            await payRegistration(this.id)
            uni.showToast({ title: '支付成功', icon: 'success' })
            this.loadDetail()
          } catch (err) {
            console.error('支付失败:', err)
          }
        }
      }
    })
  },
  			// 加载详情
  			async loadDetail() {
  				try {
  					const res = await getRegistrationDetail(this.id)
  					this.registration = res.data.registration || {}
  				} catch (err) {
  					console.error('加载详情失败:', err)
  				}
  			},

  			// 取消挂号
  			handleCancel() {
  				uni.showModal({
  					title: '提示',
  					content: '确定要取消该挂号吗？',
  					success: async (res) => {
  						if (res.confirm) {
  							try {
  								await cancelRegistration(this.id)
  								uni.showToast({
  									title: '取消成功',
  									icon: 'success'
  								})
  								this.loadDetail()
  							} catch (err) {
  								console.error('取消失败:', err)
  							}
  						}
  					}
  				})
  			}
  		}
  	}
  </script>

  <style lang="scss" scoped>
  	.detail-container {
  		min-height: 100vh;
  		background: #F5F5F5;
  		padding-bottom: 120rpx;
  	}

  	.status-card {
  		padding: 50rpx 30rpx;
  		text-align: center;

  		&.pending {
  			background: linear-gradient(135deg, #FAAD14 0%, #FFC53D 100%);
  		}

  		&.consulting {
  			background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);
  		}

  		&.completed {
  			background: linear-gradient(135deg, #52C41A 0%, #73D13D 100%);
  		}

  		&.cancelled {
  			background: linear-gradient(135deg, #999999 0%, #BBBBBB 100%);
  		}

  		.status-text {
  			font-size: 40rpx;
  			font-weight: bold;
  			color: #FFFFFF;
  			display: block;
  		}

  		.status-tip {
  			font-size: 26rpx;
  			color: rgba(255, 255, 255, 0.9);
  			margin-top: 16rpx;
  			display: block;
  		}
  	}

  	.info-card {
  		background: #FFFFFF;
  		margin: 20rpx;
  		border-radius: 16rpx;
  		padding: 30rpx;

  		.card-title {
  			font-size: 32rpx;
  			font-weight: bold;
  			color: #333;
  			padding-bottom: 20rpx;
  			border-bottom: 1rpx solid #EEEEEE;
  		}

  		.info-list {
  			.info-item {
  				display: flex;
  				justify-content: space-between;
  				padding: 20rpx 0;
  				border-bottom: 1rpx solid #F5F5F5;

  				&:last-child {
  					border-bottom: none;
  				}

  				.label {
  					font-size: 28rpx;
  					color: #666;
  					flex-shrink: 0;
  				}

  				.value {
  					font-size: 28rpx;
  					color: #333;
  					text-align: right;
  					margin-left: 20rpx;

  					&.highlight {
  						color: #1890FF;
  						font-weight: bold;
  					}

  					&.fee {
  						color: #FF6B35;
  						font-weight: bold;
  					}
  				}
  			}
  		}
  	}

  .action-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #FFFFFF;
    padding: 20rpx 30rpx;
    padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
    display: flex;
    gap: 20rpx;

    .btn-pay {
      flex: 1;
      height: 88rpx;
      line-height: 88rpx;
      background: #1890FF;
      color: #FFFFFF;
      font-size: 32rpx;
      border-radius: 44rpx;
      border: none;

      &::after {
        border: none;
      }
    }

    .btn-cancel {
      flex: 1;
      height: 88rpx;
      line-height: 88rpx;
      background: #FF4D4F;
      color: #FFFFFF;
      font-size: 32rpx;
      border-radius: 44rpx;
      border: none;

      &::after {
        border: none;
      }
    }
  }
  </style>