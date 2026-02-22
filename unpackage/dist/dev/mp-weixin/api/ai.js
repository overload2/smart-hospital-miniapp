"use strict";
const api_request = require("./request.js");
function aiChat(data) {
  return api_request.request({
    url: "/app/ai/chat",
    method: "POST",
    data
  });
}
function getAiSessions() {
  return api_request.request({
    url: "/app/ai/sessions",
    method: "GET"
  });
}
function getAiSessionDetail(sessionId) {
  return api_request.request({
    url: `/app/ai/sessions/${sessionId}`,
    method: "GET"
  });
}
exports.aiChat = aiChat;
exports.getAiSessionDetail = getAiSessionDetail;
exports.getAiSessions = getAiSessions;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/ai.js.map
