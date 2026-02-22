/**
 * 排班相关接口
 */
import request from './request'

/**
 * 获取医生可预约排班
 */
export function getAvailableSchedules(doctorId) {
	return request({
		url: '/app/schedule/available',
		method: 'GET',
		data: {
			doctorId
		}
	})
}

/**
 * 获取排班详情
 */
export function getScheduleDetail(id) {
	return request({
		url: '/app/schedule/' + id,
		method: 'GET'
	})
}

/**
 * 获取排班的细分时段列表
 */
export function getDetailSlots(scheduleId) {
	return request({
		url: '/app/schedule/' + scheduleId + '/detail-slots',
		method: 'GET'
	})
}

/**
 * 获取医生未来7天排班
 */
  export function getDoctorSchedules(doctorId) {
    return request({
      url: '/app/schedule/available',
      method: 'GET',
      data: { doctorId }
    })
  }
/**
 * 创建挂号预约
 */
  export function createRegistration(data) {
    return request({
      url: '/app/registration/create',  // 加上 /create
      method: 'POST',
      data
    })
  }