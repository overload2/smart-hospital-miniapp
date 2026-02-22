  /**
   * 请求封装
   */

  // 后端接口地址
  const BASE_URL = '/api/hospital'

  /**
   * 封装请求方法
   */
  const request = (options) => {
    return new Promise((resolve, reject) => {
      const token = uni.getStorageSync('token')

      const header = {
        'Content-Type': 'application/json',
        ...options.header
      }

      if (token) {
        header['Authorization'] = 'Bearer ' + token
      }

      uni.request({
        url: BASE_URL + options.url,
        method: options.method || 'GET',
        data: options.data,
        header: header,
        success: (res) => {
          if (res.statusCode === 200) {
            const data = res.data
            if (data.code === 200) {
              resolve(data)
            } else if (data.code === 401) {
              uni.removeStorageSync('token')
              uni.removeStorageSync('userInfo')
              uni.showToast({ title: '请先登录', icon: 'none' })
              setTimeout(() => {
                uni.navigateTo({ url: '/pages/login/index' })
              }, 1500)
              reject(data)
            } else {
              uni.showToast({ title: data.message || '请求失败', icon: 'none' })
              reject(data)
            }
          } else {
            uni.showToast({ title: '网络错误', icon: 'none' })
            reject(res)
          }
        },
        fail: (err) => {
          uni.showToast({ title: '网络连接失败', icon: 'none' })
          reject(err)
        }
      })
    })
  }

  // 默认导出
  export default request