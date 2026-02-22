  <template>
    <view class="register-container">
      <view class="form-section">
        <view class="input-item">
          <text class="label">手机号 <text class="required">*</text></text>
          <input
            v-model="form.phone"
            type="number"
            maxlength="11"
            placeholder="请输入手机号"
          />
        </view>

        <view class="input-item">
          <text class="label">密码 <text class="required">*</text></text>
          <input
            v-model="form.password"
            password
            placeholder="请输入密码（至少6位）"
          />
        </view>

        <view class="input-item">
          <text class="label">确认密码 <text class="required">*</text></text>
          <input
            v-model="form.confirmPassword"
            password
            placeholder="请再次输入密码"
          />
        </view>

        <view class="input-item">
          <text class="label">真实姓名 <text class="required">*</text></text>
          <input
            v-model="form.realName"
            placeholder="请输入真实姓名"
          />
        </view>

        <view class="input-item">
          <text class="label">身份证号</text>
          <input
            v-model="form.idCard"
            placeholder="请输入身份证号（选填）"
          />
        </view>

        <view class="input-item">
          <text class="label">性别</text>
          <view class="gender-group">
            <view
              class="gender-item"
              :class="{ active: form.gender === 'MALE' }"
              @click="form.gender = 'MALE'"
            >
              <text>男</text>
            </view>
            <view
              class="gender-item"
              :class="{ active: form.gender === 'FEMALE' }"
              @click="form.gender = 'FEMALE'"
            >
              <text>女</text>
            </view>
          </view>
        </view>

        <button class="register-btn" :loading="loading" @click="handleRegister">注册</button>

        <view class="login-link">
          <text>已有账号？</text>
          <text class="link" @click="goLogin">立即登录</text>
        </view>
      </view>
    </view>
  </template>

  <script>
  import { register } from '@/api/auth'

  export default {
    data() {
      return {
        form: {
          phone: '',
          password: '',
          confirmPassword: '',
          realName: '',
          idCard: '',
          gender: 'MALE'
        },
        loading: false
      }
    },
    methods: {
      // 注册
      async handleRegister() {
        // 表单验证
        if (!this.form.phone) {
          uni.showToast({ title: '请输入手机号', icon: 'none' })
          return
        }
        if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
          uni.showToast({ title: '手机号格式不正确', icon: 'none' })
          return
        }
        if (!this.form.password) {
          uni.showToast({ title: '请输入密码', icon: 'none' })
          return
        }
        if (this.form.password.length < 6) {
          uni.showToast({ title: '密码至少6位', icon: 'none' })
          return
        }
        if (this.form.password !== this.form.confirmPassword) {
          uni.showToast({ title: '两次密码不一致', icon: 'none' })
          return
        }
        if (!this.form.realName) {
          uni.showToast({ title: '请输入真实姓名', icon: 'none' })
          return
        }

        this.loading = true
        try {
          const submitData = {
            phone: this.form.phone,
            password: this.form.password,
            realName: this.form.realName,
            idCard: this.form.idCard,
            gender: this.form.gender
          }

          await register(submitData)

          uni.showToast({ title: '注册成功', icon: 'success' })

          // 跳转登录页
          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        } catch (err) {
          console.error('注册失败:', err)
        } finally {
          this.loading = false
        }
      },

      // 跳转登录页
      goLogin() {
        uni.navigateBack()
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .register-container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 30rpx;
  }

  .form-section {
    background: #FFFFFF;
    border-radius: 16rpx;
    padding: 30rpx;

    .input-item {
      padding: 24rpx 0;
      border-bottom: 1rpx solid #EEEEEE;

      &:last-child {
        border-bottom: none;
      }

      .label {
        font-size: 28rpx;
        color: #333;
        display: block;
        margin-bottom: 16rpx;

        .required {
          color: #FF4D4F;
        }
      }

      input {
        font-size: 30rpx;
        color: #333;
        width: 100%;
      }

      .gender-group {
        display: flex;
        gap: 30rpx;

        .gender-item {
          flex: 1;
          height: 72rpx;
          line-height: 72rpx;
          text-align: center;
          background: #F5F5F5;
          border-radius: 8rpx;
          font-size: 28rpx;
          color: #666;

          &.active {
            background: #E6F7FF;
            color: #1890FF;
            border: 1rpx solid #1890FF;
          }
        }
      }
    }

    .register-btn {
      width: 100%;
      height: 88rpx;
      line-height: 88rpx;
      background: #1890FF;
      color: #FFFFFF;
      font-size: 32rpx;
      border-radius: 44rpx;
      margin-top: 60rpx;
      border: none;
    }

    .login-link {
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