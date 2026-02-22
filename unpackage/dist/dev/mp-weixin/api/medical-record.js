"use strict";
const api_request = require("./request.js");
function getMyMedicalRecords() {
  return api_request.request({
    url: "/app/medical-record/my-list",
    method: "GET"
  });
}
function getMedicalRecordDetail(id) {
  return api_request.request({
    url: `/app/medical-record/${id}`,
    method: "GET"
  });
}
exports.getMedicalRecordDetail = getMedicalRecordDetail;
exports.getMyMedicalRecords = getMyMedicalRecords;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/medical-record.js.map
