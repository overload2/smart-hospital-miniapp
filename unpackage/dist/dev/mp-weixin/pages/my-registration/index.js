"use strict";
const common_vendor = require("../../common/vendor.js");
const api_registration = require("../../api/registration.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      registrationList: [],
      currentTab: "PENDING",
      loading: false
    };
  },
  computed: {
    // 根据Tab过滤列表
    filteredList() {
      if (this.currentTab === "all") {
        return this.registrationList;
      }
      if (this.currentTab === "PENDING") {
        return this.registrationList.filter(
          (item) => item.status === "PENDING" || item.status === "CALLED" || item.status === "CONSULTING"
        );
      }
      if (this.currentTab === "CANCELLED") {
        return this.registrationList.filter(
          (item) => item.status === "CANCELLED" || item.status === "MISSED"
        );
      }
      return this.registrationList.filter((item) => item.status === this.currentTab);
    }
  },
  onShow() {
    this.loadData();
  },
  methods: {
    // 加载挂号列表
    async loadData() {
      const token = common_vendor.index.getStorageSync("token");
      if (!token)
        return;
      this.loading = true;
      try {
        const res = await api_registration.getMyRegistrations();
        if (res.code === 200) {
          this.registrationList = res.data.registrations || [];
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/my-registration/index.vue:119", "加载挂号列表失败:", err);
      } finally {
        this.loading = false;
      }
    },
    // 切换Tab
    switchTab(tab) {
      this.currentTab = tab;
    },
    // 查看详情
    goDetail(item) {
      common_vendor.index.navigateTo({
        url: "/pages/registration-detail/index?id=" + item.id
      });
    },
    // 取消挂号
    handleCancel(item) {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要取消该挂号吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_registration.cancelRegistration(item.id);
              common_vendor.index.showToast({
                title: "取消成功",
                icon: "success"
              });
              this.loadData();
            } catch (err) {
              common_vendor.index.__f__("error", "at pages/my-registration/index.vue:152", "取消挂号失败:", err);
            }
          }
        }
      });
    },
    // 去挂号
    goRegister() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    // 去支付
    handlePay(item) {
      common_vendor.index.navigateTo({
        url: "/pages/payment/index?id=" + item.id
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.currentTab === "all" ? 1 : "",
    b: common_vendor.o(($event) => $options.switchTab("all")),
    c: $data.currentTab === "PENDING" ? 1 : "",
    d: common_vendor.o(($event) => $options.switchTab("PENDING")),
    e: $data.currentTab === "COMPLETED" ? 1 : "",
    f: common_vendor.o(($event) => $options.switchTab("COMPLETED")),
    g: $data.currentTab === "CANCELLED" ? 1 : "",
    h: common_vendor.o(($event) => $options.switchTab("CANCELLED")),
    i: common_vendor.f($options.filteredList, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.departmentName),
        b: common_vendor.t(item.statusName),
        c: common_vendor.n(item.status.toLowerCase()),
        d: common_vendor.t(item.doctorName),
        e: common_vendor.t(item.doctorTitle),
        f: common_vendor.t(item.registrationDate),
        g: common_vendor.t(item.detailTimeRange || item.timeSlotName),
        h: common_vendor.t(item.queueNumber),
        i: common_vendor.t(item.registrationFee || 0),
        j: item.status === "PENDING" && item.paymentStatus === "PENDING"
      }, item.status === "PENDING" && item.paymentStatus === "PENDING" ? {
        k: common_vendor.o(($event) => $options.handlePay(item), item.id)
      } : {}, {
        l: item.status === "PENDING"
      }, item.status === "PENDING" ? {
        m: common_vendor.o(($event) => $options.handleCancel(item), item.id)
      } : {}, {
        n: common_vendor.o(($event) => $options.goDetail(item), item.id),
        o: item.id,
        p: common_vendor.o(($event) => $options.goDetail(item), item.id)
      });
    }),
    j: common_assets._imports_0,
    k: !$data.loading && $options.filteredList.length === 0
  }, !$data.loading && $options.filteredList.length === 0 ? {
    l: common_vendor.o((...args) => $options.goRegister && $options.goRegister(...args))
  } : {}, {
    m: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d9caab00"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my-registration/index.js.map
