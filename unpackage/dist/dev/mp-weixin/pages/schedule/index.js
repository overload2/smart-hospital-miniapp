"use strict";
const common_vendor = require("../../common/vendor.js");
const api_schedule = require("../../api/schedule.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      doctorId: null,
      doctorName: "",
      dateList: [],
      selectedDate: null,
      selectedPeriod: null,
      selectedSchedule: null,
      selectedSlot: null,
      scheduleList: [],
      detailSlots: [],
      loading: false,
      showConfirm: false,
      symptom: "",
      submitting: false
    };
  },
  computed: {
    // 根据选中日期过滤排班
    filteredSchedules() {
      return this.scheduleList.filter((item) => item.scheduleDate === this.selectedDate);
    },
    // 当前日期是否有上午排班
    hasMorningSchedule() {
      return this.filteredSchedules.some((s) => s.timeSlot === "MORNING");
    },
    // 当前日期是否有下午排班
    hasAfternoonSchedule() {
      return this.filteredSchedules.some((s) => s.timeSlot === "AFTERNOON");
    }
  },
  onLoad(options) {
    this.doctorId = options.doctorId;
    this.doctorName = decodeURIComponent(options.doctorName || "");
    this.initDateList();
    this.loadSchedules();
  },
  methods: {
    // 初始化日期列表（未来7天）
    initDateList() {
      const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
      const today = /* @__PURE__ */ new Date();
      const list = [];
      for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const dateStr = `${year}-${month}-${day}`;
        list.push({
          date: dateStr,
          day: `${month}/${day}`,
          weekday: i === 0 ? "今天" : i === 1 ? "明天" : weekdays[date.getDay()],
          hasSchedule: false
        });
      }
      this.dateList = list;
    },
    // 加载医生排班
    async loadSchedules() {
      this.loading = true;
      try {
        const res = await api_schedule.getDoctorSchedules(this.doctorId);
        if (res.code === 200) {
          this.scheduleList = res.data.schedules || [];
          this.updateDateStatus();
          this.autoSelectFirstAvailable();
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/schedule/index.vue:214", "加载排班失败:", err);
        common_vendor.index.showToast({
          title: "加载失败",
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    // 更新日期的排班状态
    updateDateStatus() {
      const scheduleDates = new Set(this.scheduleList.map((s) => s.scheduleDate));
      this.dateList.forEach((item) => {
        item.hasSchedule = scheduleDates.has(item.date);
      });
    },
    // 自动选择第一个有排班的日期
    autoSelectFirstAvailable() {
      const firstAvailable = this.dateList.find((item) => item.hasSchedule);
      if (firstAvailable) {
        this.selectDate(firstAvailable);
      }
    },
    // 选择日期
    selectDate(item) {
      if (!item.hasSchedule) {
        common_vendor.index.showToast({
          title: "该日期无排班",
          icon: "none"
        });
        return;
      }
      this.selectedDate = item.date;
      this.selectedPeriod = null;
      this.selectedSchedule = null;
      this.selectedSlot = null;
      this.detailSlots = [];
      this.$nextTick(() => {
        if (this.hasMorningSchedule) {
          this.selectPeriod("MORNING");
        } else if (this.hasAfternoonSchedule) {
          this.selectPeriod("AFTERNOON");
        }
      });
    },
    // 选择时段（上午/下午）
    selectPeriod(period) {
      if (period === "MORNING" && !this.hasMorningSchedule) {
        common_vendor.index.showToast({
          title: "上午无排班",
          icon: "none"
        });
        return;
      }
      if (period === "AFTERNOON" && !this.hasAfternoonSchedule) {
        common_vendor.index.showToast({
          title: "下午无排班",
          icon: "none"
        });
        return;
      }
      this.selectedPeriod = period;
      this.selectedSlot = null;
      const schedule = this.filteredSchedules.find((s) => s.timeSlot === period);
      if (schedule) {
        this.selectedSchedule = schedule;
        this.loadDetailSlots(schedule.id);
      }
    },
    // 加载详细时段
    async loadDetailSlots(scheduleId) {
      this.loading = true;
      try {
        const res = await api_schedule.getDetailSlots(scheduleId);
        if (res.code === 200) {
          this.detailSlots = res.data.detailSlots || [];
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/schedule/index.vue:304", "加载详细时段失败:", err);
        common_vendor.index.showToast({
          title: "加载失败",
          icon: "none"
        });
      } finally {
        this.loading = false;
      }
    },
    // 选择具体时段
    selectSlot(slot) {
      if (!slot.available) {
        if (slot.unavailableReason === "FULL") {
          common_vendor.index.showToast({
            title: "该时段已约满",
            icon: "none"
          });
        } else if (slot.unavailableReason === "BOOKED") {
          common_vendor.index.showToast({
            title: "您已预约该时段",
            icon: "none"
          });
        }
        return;
      }
      this.selectedSlot = slot;
    },
    // 格式化选中信息
    formatSelectedInfo() {
      if (!this.selectedDate || !this.selectedSlot)
        return "";
      const periodText = this.selectedPeriod === "MORNING" ? "上午" : "下午";
      return `${this.selectedDate} ${periodText} ${this.selectedSlot.timeRange}`;
    },
    // 显示确认弹窗
    showConfirmModal() {
      if (!this.selectedSchedule || !this.selectedSlot) {
        common_vendor.index.showToast({
          title: "请选择就诊时间",
          icon: "none"
        });
        return;
      }
      const token = common_vendor.index.getStorageSync("token");
      if (!token) {
        common_vendor.index.showToast({
          title: "请先登录",
          icon: "none"
        });
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/login/index"
          });
        }, 1500);
        return;
      }
      this.symptom = "";
      this.showConfirm = true;
    },
    // 确认预约
    async confirmRegistration() {
      this.submitting = true;
      try {
        const data = {
          scheduleId: this.selectedSchedule.id,
          detailTimeSlot: this.selectedSlot.slotCode,
          symptom: this.symptom
        };
        const res = await api_schedule.createRegistration(data);
        if (res.code === 200) {
          common_vendor.index.showToast({
            title: "预约成功",
            icon: "success"
          });
          this.showConfirm = false;
          setTimeout(() => {
            common_vendor.index.redirectTo({
              url: "/pages/registration-detail/index?id=" + res.data.registration.id
            });
          }, 1500);
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/schedule/index.vue:392", "预约失败:", err);
        if (err.code !== 401) {
          common_vendor.index.showToast({
            title: err.message || "预约失败",
            icon: "none"
          });
        }
      } finally {
        this.submitting = false;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0,
    b: common_vendor.t($data.doctorName),
    c: common_vendor.f($data.dateList, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.weekday),
        b: common_vendor.t(item.day),
        c: item.hasSchedule
      }, item.hasSchedule ? {} : {}, {
        d: $data.selectedDate === item.date ? 1 : "",
        e: !item.hasSchedule ? 1 : "",
        f: item.date,
        g: common_vendor.o(($event) => $options.selectDate(item), item.date)
      });
    }),
    d: $data.selectedDate
  }, $data.selectedDate ? {
    e: $data.selectedPeriod === "MORNING" ? 1 : "",
    f: !$options.hasMorningSchedule ? 1 : "",
    g: common_vendor.o(($event) => $options.selectPeriod("MORNING")),
    h: $data.selectedPeriod === "AFTERNOON" ? 1 : "",
    i: !$options.hasAfternoonSchedule ? 1 : "",
    j: common_vendor.o(($event) => $options.selectPeriod("AFTERNOON"))
  } : {}, {
    k: $data.selectedSchedule && $data.detailSlots.length > 0
  }, $data.selectedSchedule && $data.detailSlots.length > 0 ? {
    l: common_vendor.t($data.selectedSchedule.registrationFee || 0),
    m: common_vendor.f($data.detailSlots, (slot, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(slot.timeRange),
        b: slot.available
      }, slot.available ? {
        c: common_vendor.t(slot.remainingCount)
      } : slot.unavailableReason === "FULL" ? {} : slot.unavailableReason === "BOOKED" ? {} : {}, {
        d: slot.unavailableReason === "FULL",
        e: slot.unavailableReason === "BOOKED",
        f: $data.selectedSlot && $data.selectedSlot.slotCode === slot.slotCode ? 1 : "",
        g: slot.available ? 1 : "",
        h: slot.unavailableReason === "FULL" ? 1 : "",
        i: slot.unavailableReason === "BOOKED" ? 1 : "",
        j: slot.slotCode,
        k: common_vendor.o(($event) => $options.selectSlot(slot), slot.slotCode)
      });
    })
  } : {}, {
    n: !$data.loading && $data.selectedDate && $options.filteredSchedules.length === 0
  }, !$data.loading && $data.selectedDate && $options.filteredSchedules.length === 0 ? {} : {}, {
    o: $data.loading
  }, $data.loading ? {} : {}, {
    p: $data.selectedSlot
  }, $data.selectedSlot ? {
    q: common_vendor.t($options.formatSelectedInfo()),
    r: common_vendor.t($data.selectedSchedule.registrationFee || 0),
    s: common_vendor.o((...args) => $options.showConfirmModal && $options.showConfirmModal(...args))
  } : {}, {
    t: $data.showConfirm
  }, $data.showConfirm ? {
    v: common_vendor.t($data.doctorName),
    w: common_vendor.t($data.selectedDate),
    x: common_vendor.t($data.selectedPeriod === "MORNING" ? "上午" : "下午"),
    y: common_vendor.t($data.selectedSlot.timeRange),
    z: common_vendor.t($data.selectedSchedule.registrationFee || 0),
    A: $data.symptom,
    B: common_vendor.o(($event) => $data.symptom = $event.detail.value),
    C: common_vendor.o(($event) => $data.showConfirm = false),
    D: $data.submitting,
    E: common_vendor.o((...args) => $options.confirmRegistration && $options.confirmRegistration(...args)),
    F: common_vendor.o(() => {
    }),
    G: common_vendor.o(($event) => $data.showConfirm = false)
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-36fbd2c4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/schedule/index.js.map
