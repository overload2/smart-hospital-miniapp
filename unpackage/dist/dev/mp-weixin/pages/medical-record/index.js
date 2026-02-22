"use strict";
const common_vendor = require("../../common/vendor.js");
const api_medicalRecord = require("../../api/medical-record.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      loading: false,
      records: []
    };
  },
  onShow() {
    this.loadRecords();
  },
  methods: {
    // 加载病历列表
    async loadRecords() {
      const token = common_vendor.index.getStorageSync("token");
      if (!token) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        setTimeout(() => {
          common_vendor.index.navigateTo({ url: "/pages/login/index" });
        }, 1500);
        return;
      }
      this.loading = true;
      try {
        const res = await api_medicalRecord.getMyMedicalRecords();
        if (res.code === 200) {
          this.records = res.data.records || [];
        } else {
          common_vendor.index.showToast({ title: res.message || "获取失败", icon: "none" });
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/medical-record/index.vue:73", "获取病历列表失败:", err);
        common_vendor.index.showToast({ title: "获取失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    // 格式化日期
    formatDate(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    // 查看详情
    goDetail(id) {
      common_vendor.index.navigateTo({ url: `/pages/medical-record-detail/index?id=${id}` });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$data.loading && $data.records.length === 0
  }, !$data.loading && $data.records.length === 0 ? {
    b: common_assets._imports_0$2
  } : {
    c: common_vendor.f($data.records, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.departmentName),
        b: common_vendor.t($options.formatDate(item.visitTime)),
        c: common_vendor.t(item.doctorName),
        d: common_vendor.t(item.diagnosis || "暂无"),
        e: item.id,
        f: common_vendor.o(($event) => $options.goDetail(item.id), item.id)
      };
    })
  }, {
    d: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-46e910e2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/medical-record/index.js.map
