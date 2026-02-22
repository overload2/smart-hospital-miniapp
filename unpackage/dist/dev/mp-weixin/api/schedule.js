"use strict";
const api_request = require("./request.js");
function getDetailSlots(scheduleId) {
  return api_request.request({
    url: "/app/schedule/" + scheduleId + "/detail-slots",
    method: "GET"
  });
}
function getDoctorSchedules(doctorId) {
  return api_request.request({
    url: "/app/schedule/available",
    method: "GET",
    data: { doctorId }
  });
}
function createRegistration(data) {
  return api_request.request({
    url: "/app/registration/create",
    // 加上 /create
    method: "POST",
    data
  });
}
exports.createRegistration = createRegistration;
exports.getDetailSlots = getDetailSlots;
exports.getDoctorSchedules = getDoctorSchedules;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/schedule.js.map
