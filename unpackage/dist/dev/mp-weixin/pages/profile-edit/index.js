"use strict";
const common_vendor = require("../../common/vendor.js");
const api_auth = require("../../api/auth.js");
const _sfc_main = {
  data() {
    return {
      form: {
        realName: "",
        gender: "",
        idCard: "",
        phone: ""
      },
      loading: false
    };
  },
  onLoad() {
    this.loadUserInfo();
  },
  methods: {
    // 加载用户信息
    async loadUserInfo() {
      try {
        const res = await api_auth.getUserInfo();
        if (res.code === 200) {
          const user = res.data.user || {};
          this.form.realName = user.realName || "";
          this.form.gender = user.gender || "";
          this.form.idCard = user.idCard || "";
          this.form.phone = user.phone || "";
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/profile-edit/index.vue:64", "获取用户信息失败:", err);
      }
    },
    // 保存
    async handleSave() {
      if (!this.form.realName) {
        common_vendor.index.showToast({ title: "请输入姓名", icon: "none" });
        return;
      }
      this.loading = true;
      try {
        const res = await api_auth.updateUserInfo({
          realName: this.form.realName,
          gender: this.form.gender,
          idCard: this.form.idCard
        });
        if (res.code === 200) {
          common_vendor.index.showToast({ title: "保存成功", icon: "success" });
          setTimeout(() => {
            common_vendor.index.navigateBack();
          }, 1500);
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/profile-edit/index.vue:89", "保存失败:", err);
      } finally {
        this.loading = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.form.realName,
    b: common_vendor.o(($event) => $data.form.realName = $event.detail.value),
    c: $data.form.gender === "MALE" ? 1 : "",
    d: common_vendor.o(($event) => $data.form.gender = "MALE"),
    e: $data.form.gender === "FEMALE" ? 1 : "",
    f: common_vendor.o(($event) => $data.form.gender = "FEMALE"),
    g: $data.form.idCard,
    h: common_vendor.o(($event) => $data.form.idCard = $event.detail.value),
    i: $data.form.phone,
    j: $data.loading,
    k: common_vendor.o((...args) => $options.handleSave && $options.handleSave(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c48df0cd"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile-edit/index.js.map
