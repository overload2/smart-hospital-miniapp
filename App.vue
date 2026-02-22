<script>
	import { updateMessageBadge } from '@/utils/badge'
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
			//每次APP显示时更新未读消息数
			updateMessageBadge()
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
</style>
