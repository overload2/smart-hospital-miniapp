"use strict";
const common_vendor = require("../../common/vendor.js");
const api_announcement = require("../../api/announcement.js");
const api_dashboard = require("../../api/dashboard.js");
const api_department = require("../../api/department.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      userInfo: {},
      unreadCount: 0,
      stats: {
        todayAppointments: 0,
        totalPatients: 0,
        totalDoctors: 0,
        pendingCount: 0
      },
      departmentCount: 0,
      departments: [],
      announcements: [],
      deptConfig: {
        "内科": { icon: "🫀", color: "linear-gradient(135deg, #FF6B6B, #FF8E8E)" },
        "外科": { icon: "🩺", color: "linear-gradient(135deg, #4ECDC4, #7BDDD5)" },
        "儿科": { icon: "👶", color: "linear-gradient(135deg, #FFE66D, #FFF0A5)" },
        "妇科": { icon: "👩", color: "linear-gradient(135deg, #FF9FF3, #FFB8F8)" },
        "骨科": { icon: "🦴", color: "linear-gradient(135deg, #54A0FF, #82BFFF)" },
        "眼科": { icon: "👁️", color: "linear-gradient(135deg, #5F27CD, #8B5CF6)" },
        "口腔科": { icon: "🦷", color: "linear-gradient(135deg, #00D2D3, #54E5E5)" },
        "皮肤科": { icon: "🧴", color: "linear-gradient(135deg, #FF9F43, #FFBE76)" }
      },
      defaultDeptConfig: { icon: "🏥", color: "linear-gradient(135deg, #1890FF, #69C0FF)" }
    };
  },
  onShow() {
    this.userInfo = common_vendor.index.getStorageSync("userInfo") || {};
    this.loadData();
  },
  methods: {
    loadData() {
      this.loadStats();
      this.loadDepartments();
      this.loadAnnouncements();
    },
    async loadStats() {
      try {
        const res = await api_dashboard.getStats();
        if (res.code === 200) {
          this.stats = res.data.stats || this.stats;
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:170", "加载统计数据失败:", err);
      }
    },
    async loadDepartments() {
      try {
        const res = await api_department.getDepartmentList();
        if (res.code === 200) {
          const list = res.data.departments || res.data.list || [];
          this.departmentCount = list.length;
          this.departments = list.slice(0, 8).map((dept) => {
            const config = this.deptConfig[dept.name] || this.defaultDeptConfig;
            return { ...dept, icon: config.icon, color: config.color };
          });
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:186", "加载科室失败:", err);
      }
    },
    async loadAnnouncements() {
      try {
        const res = await api_announcement.getAnnouncements(5);
        if (res.code === 200) {
          this.announcements = res.data.announcements || [];
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:197", "加载公告失败:", err);
      }
    },
    formatDate(dateStr) {
      if (!dateStr)
        return "";
      return dateStr.substring(5, 10);
    },
    goDepartment(deptId) {
      common_vendor.index.navigateTo({ url: `/pages/doctor/index?departmentId=${deptId}` });
    },
    goMessage() {
      const token = common_vendor.index.getStorageSync("token");
      if (!token) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        setTimeout(() => common_vendor.index.navigateTo({ url: "/pages/login/index" }), 1500);
        return;
      }
      common_vendor.index.navigateTo({ url: "/pages/message/index" });
    },
    goPage(url) {
      const needLogin = ["/pages/my-registration/index", "/pages/medical-record/index", "/pages/ai-consultation/index"];
      if (needLogin.includes(url)) {
        const token = common_vendor.index.getStorageSync("token");
        if (!token) {
          common_vendor.index.showToast({ title: "请先登录", icon: "none" });
          setTimeout(() => common_vendor.index.navigateTo({ url: "/pages/login/index" }), 1500);
          return;
        }
      }
      if (url === "/pages/my-registration/index") {
        common_vendor.index.switchTab({ url });
      } else {
        common_vendor.index.navigateTo({ url });
      }
    },
    goProfile() {
      const token = common_vendor.index.getStorageSync("token");
      if (!token) {
        common_vendor.index.navigateTo({ url: "/pages/login/index" });
      } else {
        common_vendor.index.switchTab({ url: "/pages/profile/index" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0,
    b: common_vendor.t($data.userInfo.realName || "未登录"),
    c: common_vendor.t($data.userInfo.phone || "点击登录"),
    d: $data.unreadCount > 0
  }, $data.unreadCount > 0 ? {
    e: common_vendor.t($data.unreadCount > 99 ? "99+" : $data.unreadCount)
  } : {}, {
    f: common_vendor.o((...args) => $options.goMessage && $options.goMessage(...args)),
    g: common_vendor.o((...args) => $options.goProfile && $options.goProfile(...args)),
    h: common_vendor.o(($event) => $options.goPage("/pages/department/index")),
    i: common_vendor.o(($event) => $options.goPage("/pages/my-registration/index")),
    j: common_vendor.o(($event) => $options.goPage("/pages/medical-record/index")),
    k: common_vendor.o(($event) => $options.goPage("/pages/ai-consultation/index")),
    l: common_vendor.o(($event) => $options.goPage("/pages/department/index")),
    m: common_vendor.f($data.departments, (dept, k0, i0) => {
      return {
        a: common_vendor.t(dept.icon),
        b: dept.color,
        c: common_vendor.t(dept.name),
        d: dept.id,
        e: common_vendor.o(($event) => $options.goDepartment(dept.id), dept.id)
      };
    }),
    n: common_vendor.t($data.stats.todayAppointments),
    o: common_vendor.t($data.stats.totalPatients),
    p: common_vendor.t($data.stats.totalDoctors),
    q: common_vendor.t($data.departmentCount),
    r: common_vendor.f($data.announcements, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t($options.formatDate(item.createTime)),
        c: item.id
      };
    }),
    s: $data.announcements.length === 0
  }, $data.announcements.length === 0 ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
