"use strict";
const api_request = require("./request.js");
function getDepartmentList() {
  return api_request.request({
    url: "/app/department/list",
    method: "GET"
  });
}
exports.getDepartmentList = getDepartmentList;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/department.js.map
