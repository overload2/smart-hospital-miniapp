"use strict";
const api_request = require("./request.js");
function getStats() {
  return api_request.request({
    url: "/dashboard/stats",
    method: "GET"
  });
}
exports.getStats = getStats;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/dashboard.js.map
