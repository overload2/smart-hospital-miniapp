  <template>
  	<view class="message-container">
  		<view class="message-list" v-if="messageList.length > 0">
  			<view class="message-item" :class="{ unread: item.readStatus !==1 }" v-for="item in messageList"
  				:key="item.id" @click="readMessage(item)">
  				<view class="message-header">
  					<text class="title">{{ item.title }}</text>
  					<text class="time">{{ formatTime(item.createTime) }}</text>
  				</view>
  				<view class="message-content">
  					<text>{{ item.content }}</text>
  				</view>
  			</view>
  		</view>

  		<!-- 空状态 -->
  		<view class="empty" v-if="!loading && messageList.length === 0">
  			<text>暂无消息</text>
  		</view>

  		<!-- 加载中 -->
  		<view class="loading" v-if="loading">
  			<text>加载中...</text>
  		</view>
  	</view>
  </template>

  <script>
  	import {
  		getMyMessages,
  		readMessage
  	} from '@/api/message'

  	import {
  		updateMessageBadge
  	} from '@/utils/badge'

  	export default {
  		data() {
  			return {
  				messageList: [],
  				loading: false
  			}
  		},
  		onShow() {
  			this.loadMessages()
  		},
  		methods: {
  			async loadMessages() {
  				this.loading = true
  				try {
  					const res = await getMyMessages()
  					if (res.code === 200) {
  						this.messageList = res.data.messages || []
  					}
  				} catch (err) {
  					console.error('加载消息失败:', err)
  				} finally {
  					this.loading = false
					// 加载完成后更新小红点（因为可能已读了一些）
					updateMessageBadge()
  				}
  			},

  			async readMessage(item) {
  				if (item.readStatus !== 1) {
  					try {
  						await readMessage(item.id)
  						item.readStatus = 1
						updateMessageBadge()
  					} catch (err) {
  						console.error('标记已读失败:', err)
  					}
  				}
  			},

  			formatTime(time) {
  				if (!time) return ''
  				return time.replace('T', ' ').substring(0, 16)
  			}
  		}
  	}
  </script>

  <style lang="scss" scoped>
  	.message-container {
  		min-height: 100vh;
  		background: #F5F5F5;
  	}

  	.message-list {
  		padding: 20rpx;

  		.message-item {
  			background: #FFFFFF;
  			border-radius: 16rpx;
  			padding: 30rpx;
  			margin-bottom: 20rpx;

  			&.unread {
  				border-left: 6rpx solid #1890FF;
  			}

  			.message-header {
  				display: flex;
  				justify-content: space-between;
  				align-items: center;
  				margin-bottom: 16rpx;

  				.title {
  					font-size: 30rpx;
  					font-weight: bold;
  					color: #333;
  				}

  				.time {
  					font-size: 24rpx;
  					color: #999;
  				}
  			}

  			.message-content {
  				text {
  					font-size: 28rpx;
  					color: #666;
  					line-height: 1.6;
  				}
  			}
  		}
  	}

  	.empty,
  	.loading {
  		text-align: center;
  		padding: 100rpx 0;
  		color: #999;
  		font-size: 28rpx;
  	}
  </style>