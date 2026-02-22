  import { getUnreadCount } from '@/api/message'

  /**
   * 更新消息tabBar小红点
   */
  export async function updateMessageBadge() {
    const token = uni.getStorageSync('token')
    if (!token) {
      // 未登录，移除小红点
      uni.removeTabBarBadge({ index: 2 })
      return
    }

    try {
      const res = await getUnreadCount()
      if (res.code === 200) {
        const count = res.data.count || 0
        if (count > 0) {
          // 显示数字，超过99显示99+
          uni.setTabBarBadge({
            index: 2,  // 消息tab的索引（从0开始）
            text: count > 99 ? '99+' : String(count)
          })
        } else {
          // 没有未读，移除小红点
          uni.removeTabBarBadge({ index: 2 })
        }
      }
    } catch (err) {
      console.error('获取未读消息数失败:', err)
    }
  }

  /**
   * 显示小红点（不显示数字）
   */
  export function showMessageDot() {
    uni.showTabBarRedDot({ index: 2 })
  }

  /**
   * 隐藏小红点
   */
  export function hideMessageDot() {
    uni.hideTabBarRedDot({ index: 2 })
  }