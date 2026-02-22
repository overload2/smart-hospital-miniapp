  <template>
  	<view class="login-container">
  		<!-- Logo区域 -->
  		<view class="logo-section">
  			<image class="logo" src="/static/logo.png" mode="aspectFit"></image>
  			<text class="title">智慧医院</text>
  			<text class="subtitle">便捷挂号，健康生活</text>
  		</view>

  		<!-- 表单区域 -->
  		<view class="form-section">
  			<view class="input-item">
  				<text class="label">手机号</text>
  				<input v-model="form.phone" type="number" maxlength="11" placeholder="请输入手机号"
  					placeholder-class="placeholder" />
  			</view>

  			<view class="input-item">
  				<text class="label">密码</text>
  				<input v-model="form.password" :password="!showPassword" placeholder="请输入密码"
  					placeholder-class="placeholder" />
  				<text class="toggle-pwd" @click="showPassword = !showPassword">
  					{{ showPassword ? '隐藏' : '显示' }}
  				</text>
  			</view>

  			<button class="login-btn" :loading="loading" @click="handleLogin">登录</button>

  			<view class="register-link">
  				<text>还没有账号？</text>
  				<text class="link" @click="goRegister">立即注册</text>
  			</view>
  		</view>
  	</view>
  </template>

  <script>
  	import {
  		login
  	} from '@/api/auth'
  	import {
  		updateMessageBadge
  	} from '@/utils/badge'


  	export default {
  		data() {
  			return {
  				form: {
  					phone: '',
  					password: ''
  				},
  				showPassword: false,
  				loading: false
  			}
  		},
  		methods: {
  			// 登录
  			async handleLogin() {
  				// 表单验证
  				if (!this.form.phone) {
  					uni.showToast({
  						title: '请输入手机号',
  						icon: 'none'
  					})
  					return
  				}
  				if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
  					uni.showToast({
  						title: '手机号格式不正确',
  						icon: 'none'
  					})
  					return
  				}
  				if (!this.form.password) {
  					uni.showToast({
  						title: '请输入密码',
  						icon: 'none'
  					})
  					return
  				}

  				this.loading = true
  				try {
  					const res = await login(this.form)
  					// 保存token和用户信息
  					uni.setStorageSync('token', res.data.token)
  					uni.setStorageSync('userInfo', res.data.user)
  					// 更新消息小红点
  					updateMessageBadge()

  					uni.showToast({
  						title: '登录成功',
  						icon: 'success'
  					})

  					// 跳转首页
  					setTimeout(() => {
  						uni.switchTab({
  							url: '/pages/index/index'
  						})
  					}, 1500)
  				} catch (err) {
  					console.error('登录失败:', err)
  				} finally {
  					this.loading = false
  				}
  			},

  			// 跳转注册页
  			goRegister() {
  				uni.navigateTo({
  					url: '/pages/register/index'
  				})
  			}
  		}
  	}
  </script>

  <style lang="scss" scoped>
  	.login-container {
  		min-height: 100vh;
  		background: linear-gradient(180deg, #E8F4FF 0%, #FFFFFF 100%);
  		padding: 0 40rpx;
  	}

  	.logo-section {
  		padding-top: 120rpx;
  		display: flex;
  		flex-direction: column;
  		align-items: center;

  		.logo {
  			width: 160rpx;
  			height: 160rpx;
  		}

  		.title {
  			font-size: 48rpx;
  			font-weight: bold;
  			color: #1890FF;
  			margin-top: 20rpx;
  		}

  		.subtitle {
  			font-size: 28rpx;
  			color: #999;
  			margin-top: 10rpx;
  		}
  	}

  	.form-section {
  		margin-top: 80rpx;

  		.input-item {
  			background: #FFFFFF;
  			border-radius: 16rpx;
  			padding: 24rpx 30rpx;
  			margin-bottom: 30rpx;
  			box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);

  			.label {
  				font-size: 26rpx;
  				color: #999;
  				display: block;
  				margin-bottom: 10rpx;
  			}

  			input {
  				font-size: 32rpx;
  				color: #333;
  				width: 100%;
  			}

  			.placeholder {
  				color: #CCC;
  			}

  			.toggle-pwd {
  				position: absolute;
  				right: 30rpx;
  				font-size: 26rpx;
  				color: #1890FF;
  			}
  		}

  		.login-btn {
  			width: 100%;
  			height: 96rpx;
  			line-height: 96rpx;
  			background: linear-gradient(90deg, #1890FF 0%, #36A3FF 100%);
  			color: #FFFFFF;
  			font-size: 34rpx;
  			border-radius: 48rpx;
  			margin-top: 60rpx;
  			border: none;

  			&::after {
  				border: none;
  			}
  		}

  		.register-link {
  			text-align: center;
  			margin-top: 40rpx;
  			font-size: 28rpx;
  			color: #999;

  			.link {
  				color: #1890FF;
  				margin-left: 10rpx;
  			}
  		}
  	}
  </style>