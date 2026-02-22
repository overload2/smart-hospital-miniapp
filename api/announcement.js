  import request from './request'

  /**
   * 获取首页公告列表
   */
  export function getAnnouncements(limit = 5) {
    return request({
      url: '/app/announcement/list',
      method: 'GET',
      data: { limit }
    })
  }