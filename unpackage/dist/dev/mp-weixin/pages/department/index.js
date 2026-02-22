"use strict";
const common_vendor = require("../../common/vendor.js");
const api_department = require("../../api/department.js");
const _sfc_main = {
  data() {
    return {
      departmentList: [],
      loading: false
    };
  },
  onLoad() {
    this.loadData();
  },
  methods: {
    // 加载科室列表
    async loadData() {
      this.loading = true;
      try {
        const res = await api_department.getDepartmentList();
        this.departmentList = res.data.departments || [];
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/department/index.vue:52", "加载科室列表失败:", err);
      } finally {
        this.loading = false;
      }
    },
    // 跳转医生列表
    goDoctor(item) {
      common_vendor.index.navigateTo({
        url: "/pages/doctor/index?departmentId=" + item.id + "&departmentName=" + item.name
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.departmentList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: common_vendor.t(item.description || "暂无简介"),
        c: item.id,
        d: common_vendor.o(($event) => $options.goDoctor(item), item.id)
      };
    }),
    b: !$data.loading && $data.departmentList.length === 0
  }, !$data.loading && $data.departmentList.length === 0 ? {} : {}, {
    c: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-5210d1e6"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/department/index.js.map
