  import request from './request'

  /**
   * AI对话
   * @param {Object} data - { sessionId, sessionType, message }
   * sessionType: GUIDE-智能导诊 / CONSULT-健康咨询
   */
  export function aiChat(data) {
    return request({
      url: '/app/ai/chat',
      method: 'POST',
      data
    })
  }

  /**
   * 获取我的会话列表
   */
  export function getAiSessions() {
    return request({
      url: '/app/ai/sessions',
      method: 'GET'
    })
  }

  /**
   * 获取会话详情
   */
  export function getAiSessionDetail(sessionId) {
    return request({
      url: `/app/ai/sessions/${sessionId}`,
      method: 'GET'
    })
  }

  /**
   * 结束会话
   */
  export function endAiSession(sessionId) {
    return request({
      url: `/app/ai/sessions/${sessionId}/end`,
      method: 'POST'
    })
  }