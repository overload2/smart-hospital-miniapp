"use strict";
const common_vendor = require("../../common/vendor.js");
const api_auth = require("../../api/auth.js");
const _sfc_main = {
  data() {
    return {
      form: {
        phone: "",
        password: "",
        confirmPassword: "",
        realName: "",
        idCard: "",
        gender: "MALE"
      },
      loading: false
    };
  },
  methods: {
    // 注册
    async handleRegister() {
      if (!this.form.phone) {
        common_vendor.index.showToast({ title: "请输入手机号", icon: "none" });
        return;
      }
      if (!/^1[3-9]\d{9}$/.test(this.form.phone)) {
        common_vendor.index.showToast({ title: "手机号格式不正确", icon: "none" });
        return;
      }
      if (!this.form.password) {
        common_vendor.index.showToast({ title: "请输入密码", icon: "none" });
        return;
      }
      if (this.form.password.length < 6) {
        common_vendor.index.showToast({ title: "密码至少6位", icon: "none" });
        return;
      }
      if (this.form.password !== this.form.confirmPassword) {
        common_vendor.index.showToast({ title: "两次密码不一致", icon: "none" });
        return;
      }
      if (!this.form.realName) {
        common_vendor.index.showToast({ title: "请输入真实姓名", icon: "none" });
        return;
      }
      this.loading = true;
      try {
        const submitData = {
          phone: this.form.phone,
          password: this.form.password,
          realName: this.form.realName,
          idCard: this.form.idCard,
          gender: this.form.gender
        };
        await api_auth.register(submitData);
        common_vendor.index.showToast({ title: "注册成功", icon: "success" });
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 1500);
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/register/index.vue:143", "注册失败:", err);
      } finally {
        this.loading = false;
      }
    },
    // 跳转登录页
    goLogin() {
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.form.phone,
    b: common_vendor.o(($event) => $data.form.phone = $event.detail.value),
    c: $data.form.password,
    d: common_vendor.o(($event) => $data.form.password = $event.detail.value),
    e: $data.form.confirmPassword,
    f: common_vendor.o(($event) => $data.form.confirmPassword = $event.detail.value),
    g: $data.form.realName,
    h: common_vendor.o(($event) => $data.form.realName = $event.detail.value),
    i: $data.form.idCard,
    j: common_vendor.o(($event) => $data.form.idCard = $event.detail.value),
    k: $data.form.gender === "MALE" ? 1 : "",
    l: common_vendor.o(($event) => $data.form.gender = "MALE"),
    m: $data.form.gender === "FEMALE" ? 1 : "",
    n: common_vendor.o(($event) => $data.form.gender = "FEMALE"),
    o: $data.loading,
    p: common_vendor.o((...args) => $options.handleRegister && $options.handleRegister(...args)),
    q: common_vendor.o((...args) => $options.goLogin && $options.goLogin(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-46a64346"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/index.js.map
