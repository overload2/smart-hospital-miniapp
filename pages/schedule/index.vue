<template>
	<view class="schedule-container">
		<!-- 医生信息 -->
		<view class="doctor-info">
			<view class="avatar-wrapper">
				<image class="avatar" src="/static/avatar-default.png" mode="aspectFill"></image>
			</view>
			<view class="info">
				<text class="name">{{ doctorName }}</text>
				<text class="tip">请选择就诊时间</text>
			</view>
		</view>

		<!-- 日期选择 -->
		<view class="date-section">
			<view class="section-title">选择日期</view>
			<scroll-view scroll-x class="date-scroll">
				<view class="date-list">
					<view class="date-item" :class="{
              active: selectedDate === item.date,
              disabled: !item.hasSchedule
            }" v-for="item in dateList" :key="item.date" @click="selectDate(item)">
						<text class="weekday">{{ item.weekday }}</text>
						<text class="day">{{ item.day }}</text>
						<text class="status" v-if="item.hasSchedule">有号</text>
						<text class="status no" v-else>无号</text>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 时段选择（上午/下午） -->
		<view class="period-section" v-if="selectedDate">
			<view class="section-title">选择时段</view>
			<view class="period-tabs">
				<view class="period-tab"
					:class="{ active: selectedPeriod === 'MORNING', disabled: !hasMorningSchedule }"
					@click="selectPeriod('MORNING')">
					上午
				</view>
				<view class="period-tab"
					:class="{ active: selectedPeriod === 'AFTERNOON', disabled: !hasAfternoonSchedule }"
					@click="selectPeriod('AFTERNOON')">
					下午
				</view>
			</view>
		</view>

		<!-- 详细时段选择 -->
		<view class="detail-slots-section" v-if="selectedSchedule && detailSlots.length > 0">
			<view class="section-title">选择就诊时间</view>
			<view class="schedule-info">
				<text class="fee">挂号费：¥{{ selectedSchedule.registrationFee || 0 }}</text>
			</view>
			<view class="slots-grid">
				<view class="slot-item" :class="{
            selected: selectedSlot && selectedSlot.slotCode === slot.slotCode,
            available: slot.available,
            full: slot.unavailableReason === 'FULL',
            booked: slot.unavailableReason === 'BOOKED'
          }" v-for="slot in detailSlots" :key="slot.slotCode" @click="selectSlot(slot)">
					<text class="time-range">{{ slot.timeRange }}</text>
					<text class="slot-status" v-if="slot.available">
						余{{ slot.remainingCount }}
					</text>
					<text class="slot-status" v-else-if="slot.unavailableReason === 'FULL'">
						已满
					</text>
					<text class="slot-status" v-else-if="slot.unavailableReason === 'BOOKED'">
						已约
					</text>
				</view>
			</view>
		</view>

		<!-- 空状态 -->
		<view class="empty" v-if="!loading && selectedDate && filteredSchedules.length === 0">
			<text>该日期暂无可预约排班</text>
		</view>

		<!-- 加载中 -->
		<view class="loading" v-if="loading">
			<text>加载中...</text>
		</view>

		<!-- 底部确认栏 -->
		<view class="bottom-bar" v-if="selectedSlot">
			<view class="selected-info">
				<text class="info-text">{{ formatSelectedInfo() }}</text>
				<text class="fee-text">¥{{ selectedSchedule.registrationFee || 0 }}</text>
			</view>
			<button class="confirm-btn" @click="showConfirmModal">确认预约</button>
		</view>

		<!-- 确认挂号弹窗 -->
		<view class="modal" v-if="showConfirm" @click="showConfirm = false">
			<view class="modal-content" @click.stop>
				<view class="modal-title">确认挂号信息</view>
				<view class="modal-body">
					<view class="info-row">
						<text class="label">就诊医生</text>
						<text class="value">{{ doctorName }}</text>
					</view>
					<view class="info-row">
						<text class="label">就诊日期</text>
						<text class="value">{{ selectedDate }}</text>
					</view>
					<view class="info-row">
						<text class="label">就诊时段</text>
						<text class="value">{{ selectedPeriod === 'MORNING' ? '上午' : '下午' }}
							{{ selectedSlot.timeRange }}</text>
					</view>
					<view class="info-row">
						<text class="label">挂号费用</text>
						<text class="value fee">¥{{ selectedSchedule.registrationFee || 0 }}</text>
					</view>
					<view class="symptom-input">
						<text class="label">症状描述（选填）</text>
						<textarea v-model="symptom" placeholder="请简要描述您的症状" maxlength="200"></textarea>
					</view>
				</view>
				<view class="modal-footer">
					<button class="btn-cancel" @click="showConfirm = false">取消</button>
					<button class="btn-confirm" :loading="submitting" @click="confirmRegistration">确认挂号</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		getDoctorSchedules,
		getDetailSlots,
		createRegistration
	} from '@/api/schedule'

	export default {
		data() {
			return {
				doctorId: null,
				doctorName: '',
				dateList: [],
				selectedDate: null,
				selectedPeriod: null,
				selectedSchedule: null,
				selectedSlot: null,
				scheduleList: [],
				detailSlots: [],
				loading: false,
				showConfirm: false,
				symptom: '',
				submitting: false
			}
		},
		computed: {
			// 根据选中日期过滤排班
			filteredSchedules() {
				return this.scheduleList.filter(item => item.scheduleDate === this.selectedDate)
			},
			// 当前日期是否有上午排班
			hasMorningSchedule() {
				return this.filteredSchedules.some(s => s.timeSlot === 'MORNING')
			},
			// 当前日期是否有下午排班
			hasAfternoonSchedule() {
				return this.filteredSchedules.some(s => s.timeSlot === 'AFTERNOON')
			}
		},
		onLoad(options) {
			this.doctorId = options.doctorId
			this.doctorName = decodeURIComponent(options.doctorName || '')
			this.initDateList()
			this.loadSchedules()
		},
		methods: {
			// 初始化日期列表（未来7天）
			initDateList() {
				const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
				const today = new Date()
				const list = []

				for (let i = 0; i < 7; i++) {
					const date = new Date(today)
					date.setDate(today.getDate() + i)

					const year = date.getFullYear()
					const month = String(date.getMonth() + 1).padStart(2, '0')
					const day = String(date.getDate()).padStart(2, '0')
					const dateStr = `${year}-${month}-${day}`

					list.push({
						date: dateStr,
						day: `${month}/${day}`,
						weekday: i === 0 ? '今天' : (i === 1 ? '明天' : weekdays[date.getDay()]),
						hasSchedule: false
					})
				}

				this.dateList = list
			},

			// 加载医生排班
			async loadSchedules() {
				this.loading = true
				try {
					const res = await getDoctorSchedules(this.doctorId)
					if (res.code === 200) {
						this.scheduleList = res.data.schedules || []
						this.updateDateStatus()
						this.autoSelectFirstAvailable()
					}
				} catch (err) {
					console.error('加载排班失败:', err)
					uni.showToast({
						title: '加载失败',
						icon: 'none'
					})
				} finally {
					this.loading = false
				}
			},

			// 更新日期的排班状态
			updateDateStatus() {
				const scheduleDates = new Set(this.scheduleList.map(s => s.scheduleDate))
				this.dateList.forEach(item => {
					item.hasSchedule = scheduleDates.has(item.date)
				})
			},

			// 自动选择第一个有排班的日期
			autoSelectFirstAvailable() {
				const firstAvailable = this.dateList.find(item => item.hasSchedule)
				if (firstAvailable) {
					this.selectDate(firstAvailable)
				}
			},

			// 选择日期
			selectDate(item) {
				if (!item.hasSchedule) {
					uni.showToast({
						title: '该日期无排班',
						icon: 'none'
					})
					return
				}

				this.selectedDate = item.date
				this.selectedPeriod = null
				this.selectedSchedule = null
				this.selectedSlot = null
				this.detailSlots = []

				// 自动选择第一个可用时段
				this.$nextTick(() => {
					if (this.hasMorningSchedule) {
						this.selectPeriod('MORNING')
					} else if (this.hasAfternoonSchedule) {
						this.selectPeriod('AFTERNOON')
					}
				})
			},

			// 选择时段（上午/下午）
			selectPeriod(period) {
				if (period === 'MORNING' && !this.hasMorningSchedule) {
					uni.showToast({
						title: '上午无排班',
						icon: 'none'
					})
					return
				}
				if (period === 'AFTERNOON' && !this.hasAfternoonSchedule) {
					uni.showToast({
						title: '下午无排班',
						icon: 'none'
					})
					return
				}

				this.selectedPeriod = period
				this.selectedSlot = null

				// 找到对应的排班
				const schedule = this.filteredSchedules.find(s => s.timeSlot === period)

				if (schedule) {
					this.selectedSchedule = schedule
					this.loadDetailSlots(schedule.id)
				}
			},

			// 加载详细时段
			async loadDetailSlots(scheduleId) {
				this.loading = true
				try {
					const res = await getDetailSlots(scheduleId)
					if (res.code === 200) {
						this.detailSlots = res.data.detailSlots || []
					}
				} catch (err) {
					console.error('加载详细时段失败:', err)
					uni.showToast({
						title: '加载失败',
						icon: 'none'
					})
				} finally {
					this.loading = false
				}
			},

			// 选择具体时段
			selectSlot(slot) {
				if (!slot.available) {
					if (slot.unavailableReason === 'FULL') {
						uni.showToast({
							title: '该时段已约满',
							icon: 'none'
						})
					} else if (slot.unavailableReason === 'BOOKED') {
						uni.showToast({
							title: '您已预约该时段',
							icon: 'none'
						})
					}
					return
				}
				this.selectedSlot = slot
			},

			// 格式化选中信息
			formatSelectedInfo() {
				if (!this.selectedDate || !this.selectedSlot) return ''
				const periodText = this.selectedPeriod === 'MORNING' ? '上午' : '下午'
				return `${this.selectedDate} ${periodText} ${this.selectedSlot.timeRange}`
			},

			// 显示确认弹窗
			showConfirmModal() {
				if (!this.selectedSchedule || !this.selectedSlot) {
					uni.showToast({
						title: '请选择就诊时间',
						icon: 'none'
					})
					return
				}

				// 检查是否登录
				const token = uni.getStorageSync('token')
				if (!token) {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					})
					setTimeout(() => {
						uni.navigateTo({
							url: '/pages/login/index'
						})
					}, 1500)
					return
				}

				this.symptom = ''
				this.showConfirm = true
			},

			// 确认预约
			async confirmRegistration() {
				this.submitting = true
				try {
					const data = {
						scheduleId: this.selectedSchedule.id,
						detailTimeSlot: this.selectedSlot.slotCode,
						symptom: this.symptom
					}
					const res = await createRegistration(data)
					if (res.code === 200) {
						uni.showToast({
							title: '预约成功',
							icon: 'success'
						})
						this.showConfirm = false
						setTimeout(() => {
							uni.redirectTo({
								url: '/pages/registration-detail/index?id=' + res.data.registration.id
							})
						}, 1500)
					}
				} catch (err) {
					console.error('预约失败:', err)
					// 401 错误已在 request.js 中处理，不需要再显示 toast
					if (err.code !== 401) {
						uni.showToast({
							title: err.message || '预约失败',
							icon: 'none'
						})
					}
				} finally {
					this.submitting = false
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.schedule-container {
		min-height: 100vh;
		background: #F5F5F5;
		padding-bottom: 160rpx;
	}

	.doctor-info {
		display: flex;
		align-items: center;
		background: linear-gradient(135deg, #1890FF 0%, #36A3FF 100%);
		padding: 40rpx 30rpx;

		.avatar-wrapper {
			.avatar {
				width: 100rpx;
				height: 100rpx;
				border-radius: 50%;
				background: rgba(255, 255, 255, 0.3);
			}
		}

		.info {
			margin-left: 24rpx;

			.name {
				font-size: 36rpx;
				font-weight: bold;
				color: #FFFFFF;
				display: block;
			}

			.tip {
				font-size: 26rpx;
				color: rgba(255, 255, 255, 0.8);
				margin-top: 8rpx;
				display: block;
			}
		}
	}

	.section-title {
		font-size: 30rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 20rpx;
	}

	.date-section {
		background: #FFFFFF;
		padding: 30rpx;
		margin-bottom: 20rpx;

		.date-scroll {
			white-space: nowrap;
		}

		.date-list {
			display: flex;

			.date-item {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 120rpx;
				height: 150rpx;
				margin-right: 20rpx;
				background: #F5F5F5;
				border-radius: 12rpx;
				flex-shrink: 0;

				.weekday {
					font-size: 24rpx;
					color: #666;
				}

				.day {
					font-size: 28rpx;
					color: #333;
					font-weight: bold;
					margin-top: 8rpx;
				}

				.status {
					font-size: 20rpx;
					color: #52C41A;
					margin-top: 8rpx;

					&.no {
						color: #999;
					}
				}

				&.active {
					background: #1890FF;

					.weekday,
					.day {
						color: #FFFFFF;
					}

					.status {
						color: rgba(255, 255, 255, 0.8);
					}
				}

				&.disabled {
					opacity: 0.6;

					.weekday,
					.day {
						color: #999;
					}
				}
			}
		}
	}

	.period-section {
		background: #FFFFFF;
		padding: 30rpx;
		margin-bottom: 20rpx;

		.period-tabs {
			display: flex;

			.period-tab {
				flex: 1;
				height: 80rpx;
				line-height: 80rpx;
				text-align: center;
				background: #F5F5F5;
				border-radius: 8rpx;
				margin-right: 20rpx;
				font-size: 28rpx;
				color: #666;

				&:last-child {
					margin-right: 0;
				}

				&.active {
					background: #E6F7FF;
					color: #1890FF;
					border: 2rpx solid #1890FF;
				}

				&.disabled {
					opacity: 0.5;
					color: #999;
				}
			}
		}
	}

	.detail-slots-section {
		background: #FFFFFF;
		padding: 30rpx;

		.schedule-info {
			margin-bottom: 20rpx;

			.fee {
				font-size: 28rpx;
				color: #FF6B35;
				font-weight: bold;
			}
		}

		.slots-grid {
			display: flex;
			flex-wrap: wrap;

			.slot-item {
				width: calc(33.33% - 14rpx);
				height: 100rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				background: #F5F5F5;
				border-radius: 8rpx;
				margin-right: 20rpx;
				margin-bottom: 20rpx;
				border: 2rpx solid transparent;

				&:nth-child(3n) {
					margin-right: 0;
				}

				.time-range {
					font-size: 26rpx;
					color: #333;
				}

				.slot-status {
					font-size: 22rpx;
					color: #999;
					margin-top: 6rpx;
				}

				&.available {
					background: #F6FFED;
					border-color: #B7EB8F;

					.time-range {
						color: #52C41A;
					}

					.slot-status {
						color: #52C41A;
					}
				}

				&.selected {
					background: #1890FF;
					border-color: #1890FF;

					.time-range,
					.slot-status {
						color: #FFFFFF;
					}
				}

				&.full {
					background: #FFF1F0;
					border-color: #FFA39E;

					.time-range {
						color: #FF4D4F;
					}

					.slot-status {
						color: #FF4D4F;
					}
				}

				&.booked {
					background: #E6F7FF;
					border-color: #91D5FF;

					.time-range {
						color: #1890FF;
					}

					.slot-status {
						color: #1890FF;
					}
				}
			}
		}
	}

	.bottom-bar {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background: #FFFFFF;
		padding: 20rpx 30rpx;
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
		box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
		display: flex;
		align-items: center;
		justify-content: space-between;

		.selected-info {
			flex: 1;

			.info-text {
				font-size: 26rpx;
				color: #666;
				display: block;
			}

			.fee-text {
				font-size: 32rpx;
				color: #FF6B35;
				font-weight: bold;
				margin-top: 4rpx;
				display: block;
			}
		}

		.confirm-btn {
			width: 240rpx;
			height: 80rpx;
			line-height: 80rpx;
			background: #1890FF;
			color: #FFFFFF;
			font-size: 30rpx;
			border-radius: 40rpx;
			text-align: center;
			border: none;

			&::after {
				border: none;
			}
		}
	}

	.loading,
	.empty {
		text-align: center;
		padding: 60rpx 0;
		color: #999;
		font-size: 28rpx;
	}

	// 弹窗样式
	.modal {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 999;

		.modal-content {
			width: 90%;
			background: #FFFFFF;
			border-radius: 16rpx;
			overflow: hidden;
		}

		.modal-title {
			font-size: 34rpx;
			font-weight: bold;
			color: #333;
			text-align: center;
			padding: 30rpx;
			border-bottom: 1rpx solid #EEEEEE;
		}

		.modal-body {
			padding: 30rpx;

			.info-row {
				display: flex;
				justify-content: space-between;
				padding: 16rpx 0;

				.label {
					font-size: 28rpx;
					color: #666;
				}

				.value {
					font-size: 28rpx;
					color: #333;

					&.fee {
						color: #FF6B35;
						font-weight: bold;
					}
				}
			}

			.symptom-input {
				margin-top: 20rpx;

				.label {
					font-size: 28rpx;
					color: #666;
					display: block;
					margin-bottom: 16rpx;
				}

				textarea {
					width: 100%;
					height: 150rpx;
					background: #F5F5F5;
					border-radius: 8rpx;
					padding: 16rpx;
					font-size: 28rpx;
					box-sizing: border-box;
				}
			}
		}

		.modal-footer {
			display: flex;
			border-top: 1rpx solid #EEEEEE;

			button {
				flex: 1;
				height: 100rpx;
				line-height: 100rpx;
				font-size: 32rpx;
				border-radius: 0;
				border: none;

				&::after {
					border: none;
				}
			}

			.btn-cancel {
				background: #FFFFFF;
				color: #666;
			}

			.btn-confirm {
				background: #1890FF;
				color: #FFFFFF;
			}
		}
	}
</style>