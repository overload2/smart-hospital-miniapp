  /**
   * 消息相关接口
   */
  import request from './request'

  /**
   * 获取我的消息列表
   */
  export function getMyMessages(pageNum = 1, pageSize = 20) {
    return request({
      url: '/app/message/my-list',
      method: 'GET',
      data: { pageNum, pageSize }
    })
  }

  /**
   * 获取未读消息数量
   */
  export function getUnreadCount() {
    return request({
      url: '/app/message/unread-count',
      method: 'GET'
    })
  }

  /**
   * 标记消息已读
   */
  export function readMessage(id) {
    return request({
      url: '/app/message/read/' + id,
      method: 'POST'
    })
  }

  /**
   * 全部标记已读
   */
  export function readAllMessages() {
    return request({
      url: '/app/message/read-all',
      method: 'POST'
    })
  }