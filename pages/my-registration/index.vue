  <template>
  	<view class="my-registration-container">
  		<!-- 状态筛选 -->
  		<view class="tabs">
  			<view class="tab-item" :class="{ active: currentTab === 'all' }" @click="switchTab('all')">全部</view>
  			<view class="tab-item" :class="{ active: currentTab === 'PENDING' }" @click="switchTab('PENDING')">待就诊
  			</view>
  			<view class="tab-item" :class="{ active: currentTab === 'COMPLETED' }" @click="switchTab('COMPLETED')">已完成
  			</view>
  			<view class="tab-item" :class="{ active: currentTab === 'CANCELLED' }" @click="switchTab('CANCELLED')">已取消
  			</view>
  		</view>

  		<!-- 挂号列表 -->
  		<view class="registration-list">
  			<view class="registration-item" v-for="item in filteredList" :key="item.id" @click="goDetail(item)">
  				<view class="item-header">
  					<text class="department">{{ item.departmentName }}</text>
  					<text class="status" :class="item.status.toLowerCase()">{{ item.statusName }}</text>
  				</view>
  				<view class="item-body">
  					<view class="doctor-row">
  						<image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
  						<text class="name">{{ item.doctorName }}</text>
  						<text class="title">{{ item.doctorTitle }}</text>
  					</view>
  					<view class="info-row">
  						<text class="label">就诊日期</text>
  						<text class="value">{{ item.registrationDate }}</text>
  					</view>
  					<view class="info-row">
  						<text class="label">就诊时段</text>
  						<text class="value">{{ item.detailTimeRange || item.timeSlotName }}</text>
  					</view>
  					<view class="info-row">
  						<text class="label">排队号</text>
  						<text class="value highlight">{{ item.queueNumber }}号</text>
  					</view>
  				</view>
  				<view class="item-footer">
  					<text class="fee">¥{{ item.registrationFee || 0 }}</text>
  					<view class="actions">
  						<!-- 待支付状态显示去支付按钮 -->
  						<button class="btn-pay" v-if="item.status === 'PENDING' && item.paymentStatus === 'PENDING'"
  							@click.stop="handlePay(item)">去支付</button>
  						<!-- 待就诊且未支付可取消 -->
  						<button class="btn-cancel" v-if="item.status === 'PENDING'"
  							@click.stop="handleCancel(item)">取消挂号</button>
  						<button class="btn-detail" @click.stop="goDetail(item)">查看详情</button>
  					</view>
  				</view>
  			</view>
  		</view>

  		<!-- 空状态 -->
  		<view class="empty" v-if="!loading && filteredList.length === 0">
  			<text>暂无挂号记录</text>
  			<button class="btn-go" @click="goRegister">去挂号</button>
  		</view>

  		<!-- 加载中 -->
  		<view class="loading" v-if="loading">
  			<text>加载中...</text>
  		</view>
  	</view>
  </template>

  <script>
  	import {
  		getMyRegistrations,
  		cancelRegistration
  	} from '@/api/registration'

  	export default {
  		data() {
  			return {
  				registrationList: [],
  				currentTab: 'PENDING',
  				loading: false
  			}
  		},
  computed: {
        // 根据Tab过滤列表
        filteredList() {
                if (this.currentTab === 'all') {
                        return this.registrationList
                }
                if (this.currentTab === 'PENDING') {
                        // 待就诊Tab显示：待就诊、已叫号、就诊中
                        return this.registrationList.filter(item =>
                                item.status === 'PENDING' || item.status === 'CALLED' || item.status === 'CONSULTING'
                        )
                }
                if (this.currentTab === 'CANCELLED') {
                        // 已取消Tab显示：已取消、已过号
                        return this.registrationList.filter(item =>
                                item.status === 'CANCELLED' || item.status === 'MISSED'
                        )
                }
                return this.registrationList.filter(item => item.status === this.currentTab)
        }
  },
  		onShow() {
  			this.loadData()
  		},
  		methods: {
  			// 加载挂号列表
  			async loadData() {
  				const token = uni.getStorageSync('token')
  				if (!token) return

  				this.loading = true
  				try {
  					const res = await getMyRegistrations()
  					if (res.code === 200) {
  						this.registrationList = res.data.registrations || []
  					}
  				} catch (err) {
  					console.error('加载挂号列表失败:', err)
  				} finally {
  					this.loading = false
  				}
  			},

  			// 切换Tab
  			switchTab(tab) {
  				this.currentTab = tab
  			},

  			// 查看详情
  			goDetail(item) {
  				uni.navigateTo({
  					url: '/pages/registration-detail/index?id=' + item.id
  				})
  			},

  			// 取消挂号
  			handleCancel(item) {
  				uni.showModal({
  					title: '提示',
  					content: '确定要取消该挂号吗？',
  					success: async (res) => {
  						if (res.confirm) {
  							try {
  								await cancelRegistration(item.id)
  								uni.showToast({
  									title: '取消成功',
  									icon: 'success'
  								})
  								this.loadData()
  							} catch (err) {
  								console.error('取消挂号失败:', err)
  							}
  						}
  					}
  				})
  			},

  			// 去挂号
  			goRegister() {
  				uni.switchTab({
  					url: '/pages/index/index'
  				})
  			},
  			// 去支付
  			handlePay(item) {
  				// 跳转到支付页面或调用支付接口
  				uni.navigateTo({
  					url: '/pages/payment/index?id=' + item.id
  				})
  			}
  		}
  	}
  </script>

  <style lang="scss" scoped>
  	.my-registration-container {
  		min-height: 100vh;
  		background: #F5F5F5;
  	}

  	.tabs {
  		display: flex;
  		background: #FFFFFF;
  		position: sticky;
  		top: 0;
  		z-index: 10;

  		.tab-item {
  			flex: 1;
  			height: 88rpx;
  			line-height: 88rpx;
  			text-align: center;
  			font-size: 28rpx;
  			color: #666;

  			&.active {
  				color: #1890FF;
  				font-weight: bold;
  				border-bottom: 4rpx solid #1890FF;
  			}
  		}
  	}

  	.btn-pay {
  		color: #FFFFFF;
  		background: #1890FF;
  	}

  	.registration-list {
  		padding: 20rpx;

  		.registration-item {
  			background: #FFFFFF;
  			border-radius: 16rpx;
  			margin-bottom: 20rpx;

  			.item-header {
  				display: flex;
  				justify-content: space-between;
  				padding: 24rpx 30rpx;
  				border-bottom: 1rpx solid #F5F5F5;

  				.department {
  					font-size: 30rpx;
  					font-weight: bold;
  					color: #333;
  				}

  				.status {
  					font-size: 24rpx;
  					padding: 6rpx 16rpx;
  					border-radius: 4rpx;

  					&.pending {
  						color: #1890FF;
  						background: #E6F7FF;
  					}

  					&.completed {
  						color: #999;
  						background: #F5F5F5;
  					}

  					&.cancelled {
  						color: #FF4D4F;
  						background: #FFF1F0;
  					}
  				}
				  &.called {
				        color: #FA8C16;
				        background: #FFF7E6;
				  }
				
				  &.consulting {
				        color: #52C41A;
				        background: #F6FFED;
				  }
				
				  &.missed {
				        color: #FF4D4F;
				        background: #FFF1F0;
				  }
  			}

  			.item-body {
  				padding: 24rpx 30rpx;

  				.doctor-row {
  					display: flex;
  					align-items: center;
  					margin-bottom: 20rpx;

  					.avatar {
  						width: 60rpx;
  						height: 60rpx;
  						border-radius: 50%;
  					}

  					.name {
  						font-size: 28rpx;
  						font-weight: bold;
  						color: #333;
  						margin-left: 16rpx;
  					}

  					.title {
  						font-size: 22rpx;
  						color: #1890FF;
  						background: #E6F7FF;
  						padding: 4rpx 12rpx;
  						border-radius: 4rpx;
  						margin-left: 12rpx;
  					}
  				}

  				.info-row {
  					display: flex;
  					justify-content: space-between;
  					padding: 12rpx 0;

  					.label {
  						font-size: 26rpx;
  						color: #999;
  					}

  					.value {
  						font-size: 26rpx;
  						color: #333;
  					}

  					.highlight {
  						color: #FF6B35;
  						font-weight: bold;
  					}
  				}
  			}

  			.item-footer {
  				display: flex;
  				justify-content: space-between;
  				align-items: center;
  				padding: 20rpx 30rpx;
  				border-top: 1rpx solid #F5F5F5;

  				.fee {
  					font-size: 36rpx;
  					color: #FF6B35;
  					font-weight: bold;
  				}

  				.actions {
  					display: flex;

  					button {
  						font-size: 24rpx;
  						padding: 12rpx 24rpx;
  						border-radius: 30rpx;
  						margin-left: 16rpx;
  						line-height: 1;

  						&::after {
  							border: none;
  						}
  					}

  					.btn-cancel {
  						color: #FF4D4F;
  						background: #FFF1F0;
  					}

  					.btn-detail {
  						color: #1890FF;
  						background: #E6F7FF;
  					}
  				}
  			}
  		}
  	}

  	.empty,
  	.loading {
  		text-align: center;
  		padding: 100rpx 0;
  		color: #999;
  		font-size: 28rpx;

  		.btn-go {
  			margin-top: 30rpx;
  			width: 200rpx;
  			height: 70rpx;
  			line-height: 70rpx;
  			background: #1890FF;
  			color: #FFFFFF;
  			font-size: 28rpx;
  			border-radius: 35rpx;

  			&::after {
  				border: none;
  			}
  		}
  	}
  </style>