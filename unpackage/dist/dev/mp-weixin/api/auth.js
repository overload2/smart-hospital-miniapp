"use strict";
const api_request = require("./request.js");
function login(data) {
  return api_request.request({
    url: "/app/auth/login",
    method: "POST",
    data
  });
}
function register(data) {
  return api_request.request({
    url: "/app/auth/register",
    method: "POST",
    data
  });
}
function getUserInfo() {
  return api_request.request({
    url: "/app/auth/user-info",
    method: "GET"
  });
}
function updateUserInfo(data) {
  return api_request.request({
    url: "/app/auth/update-info",
    method: "POST",
    data
  });
}
function logout() {
  return api_request.request({
    url: "/app/auth/logout",
    method: "POST"
  });
}
exports.getUserInfo = getUserInfo;
exports.login = login;
exports.logout = logout;
exports.register = register;
exports.updateUserInfo = updateUserInfo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/auth.js.map
