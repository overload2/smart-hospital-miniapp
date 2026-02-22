"use strict";
const api_request = require("./request.js");
function getDoctorList(departmentId) {
  return api_request.request({
    url: "/app/doctor/list",
    method: "GET",
    data: { departmentId }
  });
}
exports.getDoctorList = getDoctorList;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/doctor.js.map
