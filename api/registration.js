  /**
   * 挂号相关接口
   */
  import request from './request'

  /**
   * 创建挂号
   */
  export function createRegistration(data) {
    return request({
      url: '/app/registration/create',
      method: 'POST',
      data
    })
  }

  /**
   * 获取我的挂号列表
   */
  export function getMyRegistrations() {
    return request({
      url: '/app/registration/my-list',
      method: 'GET'
    })
  }

  /**
   * 获取挂号详情
   */
  export function getRegistrationDetail(id) {
    return request({
      url: '/app/registration/' + id,
      method: 'GET'
    })
  }

  /**
   * 取消挂号
   */
  export function cancelRegistration(id) {
    return request({
      url: '/app/registration/cancel/' + id,
      method: 'POST'
    })
  }
  
    export function payRegistration(id) {
      return request({
        url: '/app/registration/pay/' + id,
        method: 'POST'
      })
    }