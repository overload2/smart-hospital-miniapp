"use strict";
const common_vendor = require("../../common/vendor.js");
const api_doctor = require("../../api/doctor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      departmentId: null,
      departmentName: "",
      doctorList: [],
      loading: false
    };
  },
  onLoad(options) {
    this.departmentId = options.departmentId;
    this.departmentName = decodeURIComponent(options.departmentName || "");
    this.loadData();
  },
  methods: {
    // 加载医生列表
    async loadData() {
      this.loading = true;
      try {
        const res = await api_doctor.getDoctorList(this.departmentId);
        this.doctorList = res.data.doctors || [];
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/doctor/index.vue:69", "加载医生列表失败:", err);
      } finally {
        this.loading = false;
      }
    },
    // 跳转排班选择
    goSchedule(item) {
      common_vendor.index.navigateTo({
        url: "/pages/schedule/index?doctorId=" + item.id + "&doctorName=" + item.realName
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.departmentName),
    b: common_vendor.f($data.doctorList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.realName),
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.specialty || "暂无专长介绍"),
        d: common_vendor.t(item.registrationFee || 0),
        e: item.id,
        f: common_vendor.o(($event) => $options.goSchedule(item), item.id)
      };
    }),
    c: common_assets._imports_0,
    d: !$data.loading && $data.doctorList.length === 0
  }, !$data.loading && $data.doctorList.length === 0 ? {} : {}, {
    e: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-43416ddf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/doctor/index.js.map
