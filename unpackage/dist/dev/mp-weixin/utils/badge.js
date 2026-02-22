"use strict";
const common_vendor = require("../common/vendor.js");
const api_message = require("../api/message.js");
async function updateMessageBadge() {
  const token = common_vendor.index.getStorageSync("token");
  if (!token) {
    common_vendor.index.removeTabBarBadge({ index: 2 });
    return;
  }
  try {
    const res = await api_message.getUnreadCount();
    if (res.code === 200) {
      const count = res.data.count || 0;
      if (count > 0) {
        common_vendor.index.setTabBarBadge({
          index: 2,
          // 消息tab的索引（从0开始）
          text: count > 99 ? "99+" : String(count)
        });
      } else {
        common_vendor.index.removeTabBarBadge({ index: 2 });
      }
    }
  } catch (err) {
    common_vendor.index.__f__("error", "at utils/badge.js:30", "获取未读消息数失败:", err);
  }
}
exports.updateMessageBadge = updateMessageBadge;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/badge.js.map
