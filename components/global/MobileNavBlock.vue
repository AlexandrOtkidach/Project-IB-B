<template>
  <Transition name="slide-fade" mode="default">
    <div
      v-show="store.isMobileNav"
      class="h-100vh contact-popup-block fixed inset-0 z-[1000] bg-[#FFEFEF] text-[#E8132D]"
      :class="store.isMobileNav ? 'body-overflow' : ''"
    >
      <div class="header-mobile-nav">
        <div class="logo">IB&B</div>
        <SvgCloseIcon
          @click="
            () => {
              store.closeMobileNav();
            }
          "
        />
      </div>
      <div class="nav-block">
        <NuxtLink to="/shop" @click="closeNav">SHOP</NuxtLink>
        <NuxtLink to="/treatment" @click="closeNav">TREATMENT</NuxtLink>
        <NuxtLink to="/innerBeauty" @click="closeNav">BEAUTY</NuxtLink>
        <NuxtLink to="/locations" @click="closeNav">LOCATIONS</NuxtLink>
        <NuxtLink to="/culture" @click="closeNav">CULTURE</NuxtLink>
        <NuxtLink to="/house" @click="closeNav">HOUSE</NuxtLink>
        <div @click="openShop()">CART({{ totalCount }})</div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
@import '/assets/global/mobileHeader.css';
</style>

<script setup>
import { store } from '/store';

const closeNav = () => {
  setTimeout(()=>{
    store.closeMobileNav()
  },200)
}

const totalCount = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.count, 0)
)
const openShop = () => {
  store.closeMobileNav()
  store.openShopPopup()
}
</script>
