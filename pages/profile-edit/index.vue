  <template>
    <view class="edit-container">
      <view class="form-list">
        <view class="form-item">
          <text class="label">姓名</text>
          <input class="input" v-model="form.realName" placeholder="请输入真实姓名" />
        </view>
        <view class="form-item">
          <text class="label">性别</text>
          <view class="gender-group">
            <view class="gender-item" :class="{ active: form.gender === 'MALE' }" @click="form.gender = 'MALE'">
              <text>男</text>
            </view>
            <view class="gender-item" :class="{ active: form.gender === 'FEMALE' }" @click="form.gender = 'FEMALE'">
              <text>女</text>
            </view>
          </view>
        </view>
        <view class="form-item">
          <text class="label">身份证号</text>
          <input class="input" v-model="form.idCard" placeholder="请输入身份证号" maxlength="18" />
        </view>
        <view class="form-item">
          <text class="label">手机号</text>
          <input class="input" :value="form.phone" disabled placeholder="手机号不可修改" />
        </view>
      </view>

      <button class="save-btn" :loading="loading" @click="handleSave">保存</button>
    </view>
  </template>

  <script>
  import { getUserInfo, updateUserInfo } from '@/api/auth'

  export default {
    data() {
      return {
        form: {
          realName: '',
          gender: '',
          idCard: '',
          phone: ''
        },
        loading: false
      }
    },
    onLoad() {
      this.loadUserInfo()
    },
    methods: {
      // 加载用户信息
      async loadUserInfo() {
        try {
          const res = await getUserInfo()
          if (res.code === 200) {
            const user = res.data.user || {}
            this.form.realName = user.realName || ''
            this.form.gender = user.gender || ''
            this.form.idCard = user.idCard || ''
            this.form.phone = user.phone || ''
          }
        } catch (err) {
          console.error('获取用户信息失败:', err)
        }
      },

      // 保存
      async handleSave() {
        if (!this.form.realName) {
          uni.showToast({ title: '请输入姓名', icon: 'none' })
          return
        }

        this.loading = true
        try {
          const res = await updateUserInfo({
            realName: this.form.realName,
            gender: this.form.gender,
            idCard: this.form.idCard
          })
          if (res.code === 200) {
            uni.showToast({ title: '保存成功', icon: 'success' })
            setTimeout(() => {
              uni.navigateBack()
            }, 1500)
          }
        } catch (err) {
          console.error('保存失败:', err)
        } finally {
          this.loading = false
        }
      }
    }
  }
  </script>

  <style lang="scss" scoped>
  .edit-container {
    min-height: 100vh;
    background: #F5F5F5;
    padding: 20rpx;
  }

  .form-list {
    background: #FFFFFF;
    border-radius: 16rpx;

    .form-item {
      display: flex;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #F5F5F5;

      &:last-child {
        border-bottom: none;
      }

      .label {
        width: 160rpx;
        font-size: 30rpx;
        color: #333;
        flex-shrink: 0;
      }

      .input {
        flex: 1;
        font-size: 30rpx;
        color: #333;
        text-align: right;
      }

      .gender-group {
        flex: 1;
        display: flex;
        justify-content: flex-end;

        .gender-item {
          padding: 12rpx 32rpx;
          background: #F5F5F5;
          border-radius: 8rpx;
          margin-left: 20rpx;

          text {
            font-size: 28rpx;
            color: #666;
          }

          &.active {
            background: #E6F7FF;

            text {
              color: #1890FF;
            }
          }
        }
      }
    }
  }

  .save-btn {
    margin-top: 60rpx;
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
  </style>