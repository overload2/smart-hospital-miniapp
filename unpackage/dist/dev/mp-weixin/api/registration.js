"use strict";
const api_request = require("./request.js");
function getMyRegistrations() {
  return api_request.request({
    url: "/app/registration/my-list",
    method: "GET"
  });
}
function getRegistrationDetail(id) {
  return api_request.request({
    url: "/app/registration/" + id,
    method: "GET"
  });
}
function cancelRegistration(id) {
  return api_request.request({
    url: "/app/registration/cancel/" + id,
    method: "POST"
  });
}
function payRegistration(id) {
  return api_request.request({
    url: "/app/registration/pay/" + id,
    method: "POST"
  });
}
exports.cancelRegistration = cancelRegistration;
exports.getMyRegistrations = getMyRegistrations;
exports.getRegistrationDetail = getRegistrationDetail;
exports.payRegistration = payRegistration;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/registration.js.map
