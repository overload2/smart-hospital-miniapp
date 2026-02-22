"use strict";
const common_vendor = require("../../common/vendor.js");
const api_message = require("../../api/message.js");
const utils_badge = require("../../utils/badge.js");
const _sfc_main = {
  data() {
    return {
      messageList: [],
      loading: false
    };
  },
  onShow() {
    this.loadMessages();
  },
  methods: {
    async loadMessages() {
      this.loading = true;
      try {
        const res = await api_message.getMyMessages();
        if (res.code === 200) {
          this.messageList = res.data.messages || [];
        }
      } catch (err) {
        common_vendor.index.__f__("error", "at pages/message/index.vue:57", "加载消息失败:", err);
      } finally {
        this.loading = false;
        utils_badge.updateMessageBadge();
      }
    },
    async readMessage(item) {
      if (item.readStatus !== 1) {
        try {
          await api_message.readMessage(item.id);
          item.readStatus = 1;
          utils_badge.updateMessageBadge();
        } catch (err) {
          common_vendor.index.__f__("error", "at pages/message/index.vue:72", "标记已读失败:", err);
        }
      }
    },
    formatTime(time) {
      if (!time)
        return "";
      return time.replace("T", " ").substring(0, 16);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.messageList.length > 0
  }, $data.messageList.length > 0 ? {
    b: common_vendor.f($data.messageList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t($options.formatTime(item.createTime)),
        c: common_vendor.t(item.content),
        d: item.readStatus !== 1 ? 1 : "",
        e: item.id,
        f: common_vendor.o(($event) => $options.readMessage(item), item.id)
      };
    })
  } : {}, {
    c: !$data.loading && $data.messageList.length === 0
  }, !$data.loading && $data.messageList.length === 0 ? {} : {}, {
    d: $data.loading
  }, $data.loading ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-780fc0ad"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/message/index.js.map
