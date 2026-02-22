"use strict";
const common_vendor = require("../../common/vendor.js");
const api_auth = require("../../api/auth.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      isLogin: false,
      userInfo: {}
    };
  },
  onShow() {
    this.checkLogin();
  },
  methods: {
    // 检查登录状态
    checkLogin() {
      const token = common_vendor.index.getStorageSync("token");
      this.isLogin = !!token;
      if (this.isLogin) {
        this.loadUserInfo();
      }
    },
    // 加载用户信息
    async loadUserInfo() {
      try {
        const res = await api_auth.getUserInfo();
        if (res.code === 200) {
          this.userInfo = res.data.user || {};
          common_vendor.index.setStorageSync("userInfo", this.userInfo);
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/profile/index.vue:77", "获取用户信息失败:", err);
      }
    },
    // 格式化手机号
    formatPhone(phone) {
      if (!phone)
        return "";
      return phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
    },
    // 我的病历
    goMedicalRecord() {
      if (!this.isLogin) {
        common_vendor.index.showToast({
          title: "请先登录",
          icon: "none"
        });
        return;
      }
      common_vendor.index.navigateTo({
        url: "/pages/medical-record/index"
      });
    },
    // 去登录
    goLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/login/index"
      });
    },
    // 编辑个人信息
    goEdit() {
      common_vendor.index.navigateTo({
        url: "/pages/profile-edit/index"
      });
    },
    // 我的挂号
    goMyRegistration() {
      if (!this.isLogin) {
        common_vendor.index.showToast({
          title: "请先登录",
          icon: "none"
        });
        return;
      }
      common_vendor.index.switchTab({
        url: "/pages/my-registration/index"
      });
    },
    // 退出登录
    handleLogout() {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_auth.logout();
            } catch (err) {
              common_vendor.index.__f__("error", "at pages/profile/index.vue:140", "登出接口调用失败:", err);
            }
            common_vendor.index.removeStorageSync("token");
            common_vendor.index.removeStorageSync("userInfo");
            this.isLogin = false;
            this.userInfo = {};
            common_vendor.index.removeTabBarBadge({
              index: 2
            });
            common_vendor.index.showToast({
              title: "已退出登录",
              icon: "success"
            });
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.isLogin
  }, $data.isLogin ? {
    b: common_assets._imports_0,
    c: common_vendor.t($data.userInfo.realName || "未设置姓名"),
    d: common_vendor.t($options.formatPhone($data.userInfo.phone)),
    e: common_vendor.o((...args) => $options.goEdit && $options.goEdit(...args))
  } : {
    f: common_assets._imports_0,
    g: common_vendor.o((...args) => $options.goLogin && $options.goLogin(...args))
  }, {
    h: common_vendor.o((...args) => $options.goMyRegistration && $options.goMyRegistration(...args)),
    i: common_vendor.o((...args) => $options.goMedicalRecord && $options.goMedicalRecord(...args)),
    j: $data.isLogin
  }, $data.isLogin ? {
    k: common_vendor.o((...args) => $options.handleLogout && $options.handleLogout(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-201c0da5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/index.js.map
