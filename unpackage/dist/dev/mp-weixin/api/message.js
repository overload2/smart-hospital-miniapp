"use strict";
const api_request = require("./request.js");
function getMyMessages(pageNum = 1, pageSize = 20) {
  return api_request.request({
    url: "/app/message/my-list",
    method: "GET",
    data: { pageNum, pageSize }
  });
}
function getUnreadCount() {
  return api_request.request({
    url: "/app/message/unread-count",
    method: "GET"
  });
}
function readMessage(id) {
  return api_request.request({
    url: "/app/message/read/" + id,
    method: "POST"
  });
}
exports.getMyMessages = getMyMessages;
exports.getUnreadCount = getUnreadCount;
exports.readMessage = readMessage;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/message.js.map
