"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const utils_badge = require("./utils/badge.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/login/index.js";
  "./pages/register/index.js";
  "./pages/department/index.js";
  "./pages/doctor/index.js";
  "./pages/my-registration/index.js";
  "./pages/medical-record/index.js";
  "./pages/profile/index.js";
  "./pages/schedule/index.js";
  "./pages/registration-detail/index.js";
  "./pages/profile-edit/index.js";
  "./pages/message/index.js";
  "./pages/medical-record-detail/index.js";
  "./pages/ai-consultation/index.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:5", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:8", "App Show");
    utils_badge.updateMessageBadge();
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:13", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
