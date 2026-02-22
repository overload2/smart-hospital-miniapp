  /**
   * 科室相关接口
   */
  import request from './request'

  /**
   * 获取科室列表
   */
  export function getDepartmentList() {
    return request({
      url: '/app/department/list',
      method: 'GET'
    })
  }

  /**
   * 获取科室详情
   */
  export function getDepartmentDetail(id) {
    return request({
      url: '/app/department/' + id,
      method: 'GET'
    })
  }