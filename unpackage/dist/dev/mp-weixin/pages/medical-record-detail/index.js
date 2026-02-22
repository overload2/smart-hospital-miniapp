"use strict";
const common_vendor = require("../../common/vendor.js");
const api_medicalRecord = require("../../api/medical-record.js");
const _sfc_main = {
  data() {
    return {
      loading: false,
      recordId: null,
      record: null
    };
  },
  onLoad(options) {
    if (options.id) {
      this.recordId = options.id;
      this.loadDetail();
    }
  },
  methods: {
    // 加载病历详情
    async loadDetail() {
      this.loading = true;
      try {
        const res = await api_medicalRecord.getMedicalRecordDetail(this.recordId);
        if (res.code === 200) {
          this.record = res.data.record;
        } else {
          common_vendor.index.showToast({ title: res.message || "获取失败", icon: "none" });
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/medical-record-detail/index.vue:97", "获取病历详情失败:", err);
        common_vendor.index.showToast({ title: "获取失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
    // 格式化日期时间
    formatDateTime(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hour = String(date.getHours()).padStart(2, "0");
      const minute = String(date.getMinutes()).padStart(2, "0");
      return `${year}-${month}-${day} ${hour}:${minute}`;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.record
  }, $data.record ? common_vendor.e({
    b: common_vendor.t($data.record.departmentName),
    c: common_vendor.t($data.record.doctorName),
    d: common_vendor.t($options.formatDateTime($data.record.visitTime)),
    e: common_vendor.t($data.record.patientName),
    f: $data.record.patientGender
  }, $data.record.patientGender ? {
    g: common_vendor.t($data.record.patientGender === "MALE" ? "男" : "女")
  } : {}, {
    h: $data.record.patientAge
  }, $data.record.patientAge ? {
    i: common_vendor.t($data.record.patientAge)
  } : {}, {
    j: $data.record.chiefComplaint
  }, $data.record.chiefComplaint ? {
    k: common_vendor.t($data.record.chiefComplaint)
  } : {}, {
    l: $data.record.presentIllness
  }, $data.record.presentIllness ? {
    m: common_vendor.t($data.record.presentIllness)
  } : {}, {
    n: common_vendor.t($data.record.diagnosis || "暂无"),
    o: $data.record.prescription
  }, $data.record.prescription ? {
    p: common_vendor.t($data.record.prescription)
  } : {}, {
    q: $data.record.advice
  }, $data.record.advice ? {
    r: common_vendor.t($data.record.advice)
  } : {}) : {}, {
    s: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-02657bf0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/medical-record-detail/index.js.map
