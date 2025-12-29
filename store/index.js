import Vue from 'vue'
import Vuex from 'vuex'
import menu from './modules/menu.js'
import giftCard from './modules/giftCard.js'
import order from './modules/order.js'
import store from './modules/store.js'
import user from './modules/user.js'
import wallet from './modules/wallet.js'
import coupon from './modules/coupon.js'
import coins from './modules/coins.js'
import mosushop from './modules/mosushop.js'

Vue.use(Vuex)
export default new Vuex.Store({
    modules: {
        menu,
        giftCard,
        order,
        store,
        user,
        wallet,
        coupon,
        coins,
        mosushop
    }
})