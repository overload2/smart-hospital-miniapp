  /**
   * 认证相关接口
   */
  import request from './request'

  /**
   * 手机号密码登录
   */
  export function login(data) {
    return request({
      url: '/app/auth/login',
      method: 'POST',
      data
    })
  }

  /**
   * 患者注册
   */
  export function register(data) {
    return request({
      url: '/app/auth/register',
      method: 'POST',
      data
    })
  }

  /**
   * 获取当前用户信息
   */
  export function getUserInfo() {
    return request({
      url: '/app/auth/user-info',
      method: 'GET'
    })
  }

  /**
   * 更新用户信息
   */
  export function updateUserInfo(data) {
    return request({
      url: '/app/auth/update-info',
      method: 'POST',
      data
    })
  }
  
    /**
     * 退出登录
     */
    export function logout() {
      return request({
        url: '/app/auth/logout',
        method: 'POST'
      })
    }