"use strict";
const common_vendor = require("../../common/vendor.js");
const api_ai = require("../../api/ai.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      // 会话列表
      sessions: [],
      loadingHistory: false,
      // 当前会话
      sessionId: null,
      sessionType: "",
      messages: [],
      inputText: "",
      loading: false,
      scrollTop: 0
    };
  },
  onLoad(options) {
    if (options.sessionId) {
      this.sessionId = Number(options.sessionId);
      this.loadSession();
    } else if (options.type) {
      this.sessionType = options.type;
    }
  },
  onShow() {
    if (!this.sessionType && !this.sessionId) {
      this.loadSessions();
    }
  },
  methods: {
    // 加载历史会话列表
    async loadSessions() {
      this.loadingHistory = true;
      try {
        const res = await api_ai.getAiSessions();
        if (res.code === 200) {
          this.sessions = res.data.sessions || [];
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/ai-consultation/index.vue:153", "加载会话列表失败:", err);
      } finally {
        this.loadingHistory = false;
      }
    },
    // 选择问诊类型（开始新会话）
    selectType(type) {
      this.sessionType = type;
      this.sessionId = null;
      this.messages = [];
    },
    // 打开历史会话
    openSession(session) {
      this.sessionId = session.id;
      this.sessionType = session.sessionType;
      this.loadSession();
    },
    // 加载会话详情
    async loadSession() {
      try {
        const res = await api_ai.getAiSessionDetail(this.sessionId);
        if (res.code === 200 && res.data.session) {
          const session = res.data.session;
          this.sessionType = session.sessionType;
          if (session.messages && session.messages.length > 0) {
            this.messages = session.messages.map((m) => ({
              role: m.role === "USER" ? "user" : "ai",
              content: m.content,
              recommendedDepartmentId: m.recommendedDepartmentId,
              recommendedDepartmentName: m.recommendedDepartmentName,
              recommendedDoctorId: m.recommendedDoctorId,
              recommendedDoctorName: m.recommendedDoctorName
            }));
          }
          this.scrollToBottom();
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/ai-consultation/index.vue:194", "加载会话失败:", err);
      }
    },
    // 返回列表
    goBack() {
      this.sessionId = null;
      this.sessionType = "";
      this.messages = [];
      this.inputText = "";
      this.loadSessions();
    },
    // 发送消息
    async sendMessage() {
      const text = this.inputText.trim();
      if (!text || this.loading)
        return;
      this.messages.push({ role: "user", content: text });
      this.inputText = "";
      this.scrollToBottom();
      this.loading = true;
      try {
        const res = await api_ai.aiChat({
          sessionId: this.sessionId,
          sessionType: this.sessionType,
          message: text
        });
        if (res.code === 200 && res.data.chat) {
          const chat = res.data.chat;
          if (!this.sessionId) {
            this.sessionId = chat.sessionId;
          }
          this.messages.push({
            role: "ai",
            content: chat.reply,
            recommendedDepartmentId: chat.recommendedDepartmentId,
            recommendedDepartmentName: chat.recommendedDepartmentName,
            recommendedDoctorId: chat.recommendedDoctorId,
            recommendedDoctorName: chat.recommendedDoctorName
          });
        } else {
          common_vendor.index.showToast({ title: res.message || "请求失败", icon: "none" });
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/ai-consultation/index.vue:245", "AI对话失败:", err);
        common_vendor.index.showToast({ title: "网络错误，请重试", icon: "none" });
      } finally {
        this.loading = false;
        this.scrollToBottom();
      }
    },
    // 滚动到底部
    scrollToBottom() {
      this.$nextTick(() => {
        this.scrollTop = this.scrollTop + 9999;
      });
    },
    // 去挂号
    goRegister(msg) {
      if (msg.recommendedDepartmentId) {
        common_vendor.index.navigateTo({
          url: `/pages/doctor/index?departmentId=${msg.recommendedDepartmentId}`
        });
      } else {
        common_vendor.index.showToast({
          title: "请手动选择" + (msg.recommendedDepartmentName || "科室"),
          icon: "none",
          duration: 1500
        });
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/department/index"
          });
        }, 500);
      }
    },
    // 格式化时间
    formatTime(timeStr) {
      if (!timeStr)
        return "";
      const date = new Date(timeStr);
      const now = /* @__PURE__ */ new Date();
      const diff = now - date;
      if (diff < 24 * 60 * 60 * 1e3 && date.getDate() === now.getDate()) {
        return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
      }
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      if (date.getDate() === yesterday.getDate()) {
        return "昨天";
      }
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$data.sessionType && !$data.sessionId
  }, !$data.sessionType && !$data.sessionId ? common_vendor.e({
    b: common_assets._imports_0$3,
    c: common_vendor.o(($event) => $options.selectType("GUIDE")),
    d: common_assets._imports_1,
    e: common_vendor.o(($event) => $options.selectType("CONSULT")),
    f: $data.sessions.length > 0
  }, $data.sessions.length > 0 ? {
    g: common_vendor.f($data.sessions, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.sessionTypeName),
        b: common_vendor.t(item.title || "新会话"),
        c: common_vendor.t($options.formatTime(item.createTime)),
        d: common_vendor.t(item.status === 1 ? "进行中" : "已结束"),
        e: item.status === 0 ? 1 : "",
        f: item.id,
        g: common_vendor.o(($event) => $options.openSession(item), item.id)
      };
    })
  } : {}, {
    h: $data.sessions.length === 0 && !$data.loadingHistory
  }, $data.sessions.length === 0 && !$data.loadingHistory ? {} : {}) : {}, {
    i: $data.sessionType || $data.sessionId
  }, $data.sessionType || $data.sessionId ? common_vendor.e({
    j: $data.messages.length === 0
  }, $data.messages.length === 0 ? common_vendor.e({
    k: common_assets._imports_2,
    l: $data.sessionType === "GUIDE"
  }, $data.sessionType === "GUIDE" ? {} : {}) : {}, {
    m: common_vendor.f($data.messages, (msg, index, i0) => {
      return common_vendor.e({
        a: msg.role === "user" ? "/static/avatar-default.png" : "/static/ai-avatar.png",
        b: common_vendor.t(msg.content),
        c: msg.recommendedDepartmentName
      }, msg.recommendedDepartmentName ? common_vendor.e({
        d: common_vendor.t(msg.recommendedDepartmentName),
        e: msg.recommendedDoctorName
      }, msg.recommendedDoctorName ? {
        f: common_vendor.t(msg.recommendedDoctorName)
      } : {}, {
        g: common_vendor.o(($event) => $options.goRegister(msg), index)
      }) : {}, {
        h: index,
        i: common_vendor.n(msg.role)
      });
    }),
    n: $data.loading
  }, $data.loading ? {
    o: common_assets._imports_2
  } : {}, {
    p: $data.scrollTop
  }) : {}, {
    q: $data.sessionType || $data.sessionId
  }, $data.sessionType || $data.sessionId ? {
    r: $data.loading,
    s: common_vendor.o((...args) => $options.sendMessage && $options.sendMessage(...args)),
    t: $data.inputText,
    v: common_vendor.o(($event) => $data.inputText = $event.detail.value),
    w: !$data.inputText.trim() || $data.loading,
    x: common_vendor.o((...args) => $options.sendMessage && $options.sendMessage(...args))
  } : {}, {
    y: $data.sessionType || $data.sessionId
  }, $data.sessionType || $data.sessionId ? {
    z: common_vendor.o((...args) => $options.goBack && $options.goBack(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-33132bf1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai-consultation/index.js.map
