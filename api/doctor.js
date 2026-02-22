  /**
   * 医生相关接口
   */
  import request from './request'

  /**
   * 根据科室获取医生列表
   */
  export function getDoctorList(departmentId) {
    return request({
      url: '/app/doctor/list',
      method: 'GET',
      data: { departmentId }
    })
  }

  /**
   * 获取医生详情
   */
  export function getDoctorDetail(id) {
    return request({
      url: '/app/doctor/' + id,
      method: 'GET'
    })
  }