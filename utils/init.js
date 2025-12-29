import Vue from 'vue'

const windowInfo = uni.getSystemInfoSync()
Vue.prototype.$statusBar = windowInfo.statusBarHeight
// #ifdef MP-WEIXIN
let { height, top } = uni.getMenuButtonBoundingClientRect()
Vue.prototype.$menuButtonTop = height + top
// #endif