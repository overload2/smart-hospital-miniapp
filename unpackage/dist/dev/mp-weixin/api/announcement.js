"use strict";
const api_request = require("./request.js");
function getAnnouncements(limit = 5) {
  return api_request.request({
    url: "/app/announcement/list",
    method: "GET",
    data: { limit }
  });
}
exports.getAnnouncements = getAnnouncements;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/announcement.js.map
