<template>
  <view class="coupons">
    <nav-tab
      :items="tabList"
      v-model="currentTab"
      @change="handleTabChange"
    />
    <scroll-view
      :style="{ height: scrollHeight + 'px' }"
      scroll-y
    >
      <view class="pb-lg">
        <home-item-list
          :show-header="false"
          btn-type="default"
          :items="couponItemList"
        />
      </view>
    </scroll-view>
  </view>
</template>
<script>
import { mapState, mapActions } from "vuex"
import HomeItemList from "../HomItemList/HomeItemList.vue"
export default {
  name: "Coupons",
  components: {
    HomeItemList
  },
  data() {
    return {
      scrollHeight: 0,
      currentTab: 0,
      tabList: ["折扣券", "满减券"]
    }
  },
  created() {
    this.scrollHeight = uni.getSystemInfoSync().windowHeight - 44 - uni.upx2px(172)
    this.getCouponItemListAction(this.currentTab)
  },
  computed: {
    ...mapState("mosushop", ["couponItemList"])
  },
  methods: {
    ...mapActions("mosushop", ["getCouponItemListAction"]),
    handleTabChange() {
      this.getCouponItemListAction(this.currentTab)
    }
  }
}
</script>
<style lang="scss" scoped>
.coupons {
  background-color: #fff;
}
</style>
