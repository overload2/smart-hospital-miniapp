"use strict";
const common_vendor = require("../../common/vendor.js");
const api_auth = require("../../api/auth.js");
const utils_badge = require("../../utils/badge.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      form: {
        phone: "",
        password: ""
      },
      showPassword: false,
      loading: false
    };
  },
  methods: {
    // 登录
    async handleLogin() {
      if (!this.form.phone) {
        common_vendor.index.showToast({
          title: "请输入手机号",
          icon: "none"
        });
        return;
      }
      if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
        common_vendor.index.showToast({
          title: "手机号格式不正确",
          icon: "none"
        });
        return;
      }
      if (!this.form.password) {
        common_vendor.index.showToast({
          title: "请输入密码",
          icon: "none"
        });
        return;
      }
      this.loading = true;
      try {
        const res = await api_auth.login(this.form);
        common_vendor.index.setStorageSync("token", res.data.token);
        common_vendor.index.setStorageSync("userInfo", res.data.user);
        utils_badge.updateMessageBadge();
        common_vendor.index.showToast({
          title: "登录成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }, 1500);
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/login/index.vue:104", "登录失败:", err);
      } finally {
        this.loading = false;
      }
    },
    // 跳转注册页
    goRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/register/index"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: $data.form.phone,
    c: common_vendor.o(($event) => $data.form.phone = $event.detail.value),
    d: !$data.showPassword,
    e: $data.form.password,
    f: common_vendor.o(($event) => $data.form.password = $event.detail.value),
    g: common_vendor.t($data.showPassword ? "隐藏" : "显示"),
    h: common_vendor.o(($event) => $data.showPassword = !$data.showPassword),
    i: $data.loading,
    j: common_vendor.o((...args) => $options.handleLogin && $options.handleLogin(...args)),
    k: common_vendor.o((...args) => $options.goRegister && $options.goRegister(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d08ef7d4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/index.js.map
