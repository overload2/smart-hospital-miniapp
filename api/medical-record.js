import request from './request'

/**
 * 获取我的病历列表
 */
export function getMyMedicalRecords() {
	return request({
		url: '/app/medical-record/my-list',
		method: 'GET'
	})
}

/**
 * 获取病历详情
 */
export function getMedicalRecordDetail(id) {
	return request({
		url: `/app/medical-record/${id}`,
		method: 'GET'
	})
}

/**
 * 根据挂号ID获取病历
 */
export function getMedicalRecordByRegistration(registrationId) {
	return request({
		url: `/app/medical-record/registration/${registrationId}`,
		method: 'GET'
	})
}