  <template>
  	<view class="profile-container">
  		<!-- 用户信息卡片 -->
  		<view class="user-card" v-if="isLogin">
  			<view class="user-info">
  				<image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
  				<view class="info">
  					<text class="name">{{ userInfo.realName || '未设置姓名' }}</text>
  					<text class="phone">{{ formatPhone(userInfo.phone) }}</text>
  				</view>
  			</view>
  			<view class="edit-btn" @click="goEdit">
  				<text>编辑</text>
  			</view>
  		</view>

  		<!-- 未登录状态 -->
  		<view class="login-card" v-else @click="goLogin">
  			<image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
  			<text class="login-text">点击登录</text>
  		</view>

  		<!-- 功能菜单 -->
  		<view class="menu-list">
  			<view class="menu-item" @click="goMyRegistration">
  				<text class="menu-title">我的挂号</text>
  				<text class="menu-arrow">></text>
  			</view>
  			<view class="menu-item" @click="goMedicalRecord">
  				<text class="menu-title">我的病历</text>
  				<text class="menu-arrow">></text>
  			</view>
  		</view>

  		<!-- 退出登录 -->
  		<view class="logout-btn" v-if="isLogin" @click="handleLogout">
  			<text>退出登录</text>
  		</view>
  	</view>
  </template>

  <script>
  	import {
  		getUserInfo,
  		logout
  	} from '@/api/auth'

  	export default {
  		data() {
  			return {
  				isLogin: false,
  				userInfo: {}
  			}
  		},
  		onShow() {
  			this.checkLogin()
  		},
  		methods: {
  			// 检查登录状态
  			checkLogin() {
  				const token = uni.getStorageSync('token')
  				this.isLogin = !!token
  				if (this.isLogin) {
  					this.loadUserInfo()
  				}
  			},

  			// 加载用户信息
  			async loadUserInfo() {
  				try {
  					const res = await getUserInfo()
  					if (res.code === 200) {
  						this.userInfo = res.data.user || {}
  						uni.setStorageSync('userInfo', this.userInfo)
  					}
  				} catch (err) {
  					console.error('获取用户信息失败:', err)
  				}
  			},

  			// 格式化手机号
  			formatPhone(phone) {
  				if (!phone) return ''
  				return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  			},

  			// 我的病历
  			goMedicalRecord() {
  				if (!this.isLogin) {
  					uni.showToast({
  						title: '请先登录',
  						icon: 'none'
  					})
  					return
  				}
  				uni.navigateTo({
  					url: '/pages/medical-record/index'
  				})
  			},
  			// 去登录
  			goLogin() {
  				uni.navigateTo({
  					url: '/pages/login/index'
  				})
  			},

  			// 编辑个人信息
  			goEdit() {
  				uni.navigateTo({
  					url: '/pages/profile-edit/index'
  				})
  			},

  			// 我的挂号
  			goMyRegistration() {
  				if (!this.isLogin) {
  					uni.showToast({
  						title: '请先登录',
  						icon: 'none'
  					})
  					return
  				}
  				uni.switchTab({
  					url: '/pages/my-registration/index'
  				})
  			},


  			// 退出登录
  			handleLogout() {
  				uni.showModal({
  					title: '提示',
  					content: '确定要退出登录吗？',
  					success: async (res) => {
  						if (res.confirm) {
  							try {
  								// 调用后端登出接口
  								await logout()
  							} catch (err) {
  								console.error('登出接口调用失败:', err)
  							}
  							// 无论接口是否成功，都清除本地数据
  							uni.removeStorageSync('token')
  							uni.removeStorageSync('userInfo')
  							this.isLogin = false
  							this.userInfo = {}
  							// 清除消息小红点
  							uni.removeTabBarBadge({
  								index: 2
  							})
  							uni.showToast({
  								title: '已退出登录',
  								icon: 'success'
  							})
  						}
  					}
  				})
  			}
  		}
  	}
  </script>

  <style lang="scss" scoped>
  	.profile-container {
  		min-height: 100vh;
  		background: #F5F5F5;
  	}

  	.user-card {
  		display: flex;
  		justify-content: space-between;
  		align-items: center;
  		background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);
  		padding: 60rpx 30rpx;

  		.user-info {
  			display: flex;
  			align-items: center;

  			.avatar {
  				width: 120rpx;
  				height: 120rpx;
  				border-radius: 50%;
  				background: rgba(255, 255, 255, 0.3);
  			}

  			.info {
  				margin-left: 24rpx;

  				.name {
  					font-size: 36rpx;
  					font-weight: bold;
  					color: #FFFFFF;
  					display: block;
  				}

  				.phone {
  					font-size: 26rpx;
  					color: rgba(255, 255, 255, 0.8);
  					margin-top: 8rpx;
  					display: block;
  				}
  			}
  		}

  		.edit-btn {
  			padding: 12rpx 24rpx;
  			background: rgba(255, 255, 255, 0.2);
  			border-radius: 30rpx;

  			text {
  				font-size: 26rpx;
  				color: #FFFFFF;
  			}
  		}
  	}

  	.login-card {
  		display: flex;
  		flex-direction: column;
  		align-items: center;
  		background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);
  		padding: 60rpx 30rpx;

  		.avatar {
  			width: 120rpx;
  			height: 120rpx;
  			border-radius: 50%;
  			background: rgba(255, 255, 255, 0.3);
  		}

  		.login-text {
  			font-size: 30rpx;
  			color: #FFFFFF;
  			margin-top: 20rpx;
  		}
  	}

  	.menu-list {
  		background: #FFFFFF;
  		margin: 20rpx;
  		border-radius: 16rpx;

  		.menu-item {
  			display: flex;
  			justify-content: space-between;
  			align-items: center;
  			padding: 30rpx;
  			border-bottom: 1rpx solid #F5F5F5;

  			&:last-child {
  				border-bottom: none;
  			}

  			.menu-title {
  				font-size: 30rpx;
  				color: #333;
  			}

  			.menu-arrow {
  				font-size: 28rpx;
  				color: #999;
  			}
  		}
  	}

  	.logout-btn {
  		margin: 40rpx 20rpx;
  		height: 88rpx;
  		line-height: 88rpx;
  		text-align: center;
  		background: #FFFFFF;
  		border-radius: 16rpx;

  		text {
  			font-size: 30rpx;
  			color: #FF4D4F;
  		}
  	}
  </style>