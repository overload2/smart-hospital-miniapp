"use strict";
const common_vendor = require("../../common/vendor.js");
const api_registration = require("../../api/registration.js");
const _sfc_main = {
  data() {
    return {
      id: null,
      registration: {}
    };
  },
  computed: {
    statusClass() {
      const status = this.registration.status;
      if (status === "PENDING")
        return "pending";
      if (status === "CONSULTING")
        return "consulting";
      if (status === "COMPLETED")
        return "completed";
      if (status === "CANCELLED")
        return "cancelled";
      return "";
    },
    statusTip() {
      const status = this.registration.status;
      const paymentStatus = this.registration.paymentStatus;
      if (status === "PENDING" && paymentStatus === "PENDING") {
        return "请尽快完成支付";
      }
      if (status === "PENDING" && paymentStatus === "PAID") {
        return "请按时到医院就诊";
      }
      if (status === "CONSULTING")
        return "正在就诊中";
      if (status === "COMPLETED")
        return "就诊已完成";
      if (status === "CANCELLED")
        return "挂号已取消";
      return "";
    },
    canCancel() {
      const status = this.registration.status;
      return status === "PENDING";
    },
    canPay() {
      const status = this.registration.status;
      const paymentStatus = this.registration.paymentStatus;
      return status === "PENDING" && paymentStatus === "PENDING";
    }
  },
  onLoad(options) {
    this.id = options.id;
    this.loadDetail();
  },
  methods: {
    // 去支付
    async handlePay() {
      common_vendor.index.showModal({
        title: "确认支付",
        content: "确认支付 ¥" + this.registration.registrationFee + " 吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_registration.payRegistration(this.id);
              common_vendor.index.showToast({ title: "支付成功", icon: "success" });
              this.loadDetail();
            } catch (err) {
              common_vendor.index.__f__("error", "at pages/registration-detail/index.vue:121", "支付失败:", err);
            }
          }
        }
      });
    },
    // 加载详情
    async loadDetail() {
      try {
        const res = await api_registration.getRegistrationDetail(this.id);
        this.registration = res.data.registration || {};
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/registration-detail/index.vue:133", "加载详情失败:", err);
      }
    },
    // 取消挂号
    handleCancel() {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要取消该挂号吗？",
        success: async (res) => {
          if (res.confirm) {
            try {
              await api_registration.cancelRegistration(this.id);
              common_vendor.index.showToast({
                title: "取消成功",
                icon: "success"
              });
              this.loadDetail();
            } catch (err) {
              common_vendor.index.__f__("error", "at pages/registration-detail/index.vue:152", "取消失败:", err);
            }
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($data.registration.statusName),
    b: common_vendor.t($options.statusTip),
    c: common_vendor.n($options.statusClass),
    d: common_vendor.t($data.registration.registrationNo),
    e: common_vendor.t($data.registration.departmentName),
    f: common_vendor.t($data.registration.doctorName),
    g: common_vendor.t($data.registration.registrationDate),
    h: common_vendor.t($data.registration.timeSlotName),
    i: common_vendor.t($data.registration.timeRange),
    j: common_vendor.t($data.registration.queueNumber),
    k: common_vendor.t($data.registration.registrationFee),
    l: common_vendor.t($data.registration.paymentStatusName),
    m: $data.registration.symptom
  }, $data.registration.symptom ? {
    n: common_vendor.t($data.registration.symptom)
  } : {}, {
    o: $options.canCancel || $options.canPay
  }, $options.canCancel || $options.canPay ? common_vendor.e({
    p: $options.canPay
  }, $options.canPay ? {
    q: common_vendor.o((...args) => $options.handlePay && $options.handlePay(...args))
  } : {}, {
    r: $options.canCancel
  }, $options.canCancel ? {
    s: common_vendor.o((...args) => $options.handleCancel && $options.handleCancel(...args))
  } : {}) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4672b2f1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/registration-detail/index.js.map
