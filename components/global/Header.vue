<template>
  <div class="header-wrap">
    <header class="header" :class="(scrollBlock ? 'show-scroll' : '')">
      <NuxtLink to="/" class="logo" @click="goTop">IB&B</NuxtLink>
      <div class="nav-block">
        <div class="nav-child-block">
          <NuxtLink to="/shop">SHOP</NuxtLink>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/treatment">TREATMENT</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/treatment/brow/">BROW TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/brows" class="sub-link">BROWS TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/lashes" class="sub-link">LASHES TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/waxing" class="sub-link">WAXING</NuxtLink>
            <NuxtLink to="/treatment/permanent-make-up">PERMANENT MAKE UP</NuxtLink>  
            <NuxtLink to="/treatment/permanent-brows" class="sub-link">BROWS MAKE UP</NuxtLink>
            <NuxtLink to="/treatment/permanent-eyes" class="sub-link">EYES MAKE UP</NuxtLink>
            <NuxtLink to="/treatment/permanent-lips" class="sub-link">LIPS MAKE UP</NuxtLink>
            <NuxtLink to="/prices">PRICES</NuxtLink>
          </div>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/innerBeauty">BEAUTY</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/innerBeauty/balance">BALANCE</NuxtLink>
            <NuxtLink to="/innerBeauty/strength">STRENGTH</NuxtLink>
            <NuxtLink to="/innerBeauty/mindfulness">MINDFULNESS</NuxtLink>
          </div>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/culture">CULTURE</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/culture/our-story">OUR STORY</NuxtLink>
            <NuxtLink to="/culture/meet-the-team">OUR TEAM</NuxtLink>
            <NuxtLink to="/culture/timeline">TIMELINE</NuxtLink>
          </div>
        </div>
        <NuxtLink to="/locations">LOCATIONS</NuxtLink>
        <NuxtLink to="/house">HOUSE</NuxtLink>
        <NuxtLink to="/contactUs">CONTACT US</NuxtLink>
        <div 
          class="shop-popup" 
          @click="store.openShopPopup()"
        >CART({{ totalCount }})</div>
      </div>
      <SwitchLang />
      <div
        class="burger-button"
        @click="
          () => {
            store.openMobileNav();
          }
        "
      >
        <SvgBurgerIcon />
      </div>
      <Transition name="slide-fade" mode="default">
        <ShopPopup v-if="store.isOpenShop"/>
      </Transition>
    </header>
    <div class="scroll-header" :class="(scrollBlock && !store.isOpenShop ? 'show-scroll-header-block' : ''), (openNavScrollBlock ? 'open' : '')">
      <div class="burger"  v-if="!openNavScrollBlock" @click="openNavScrollBlock = !openNavScrollBlock"><SvgBurgerIcon/></div>
      <NuxtLink class="logo" to="/" v-if="openNavScrollBlock">IB&B</NuxtLink>
      <div class="scroll-nav-header">
        <div class="nav-child-block">
          <NuxtLink to="/shop">SHOP</NuxtLink>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/treatment">TREATMENT</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/treatment/brow/">BROW TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/brows" class="sub-link">BROWS TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/lashes" class="sub-link">LASHES TREATMENT</NuxtLink>
            <NuxtLink to="/treatment/waxing" class="sub-link">WAXING</NuxtLink>
            <NuxtLink to="/treatment/permanent-make-up">PERMANENT MAKE UP</NuxtLink>  
            <NuxtLink to="/treatment/permanent-brows" class="sub-link">BROWS MAKE UP</NuxtLink>
            <NuxtLink to="/treatment/permanent-eyes" class="sub-link">EYES MAKE UP</NuxtLink>
            <NuxtLink to="/treatment/permanent-lips" class="sub-link">LIPS MAKE UP</NuxtLink>
            <NuxtLink to="/prices">PRICES</NuxtLink>
          </div>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/innerBeauty">BEAUTY</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/innerBeauty/balance">BALANCE</NuxtLink>
            <NuxtLink to="/innerBeauty/strength">STRENGTH</NuxtLink>
            <NuxtLink to="/innerBeauty/mindfulness">MINDFULNESS</NuxtLink>
          </div>
        </div>
        <div class="nav-child-block">
          <NuxtLink to="/culture">CULTURE</NuxtLink>
          <div class="nav-child">
            <NuxtLink to="/culture/our-story">OUR STORY</NuxtLink>
            <NuxtLink to="/culture/meet-the-team">OUR TEAM</NuxtLink>
            <NuxtLink to="/culture/timeline">TIMELINE</NuxtLink>
          </div>
        </div>
        <NuxtLink to="/locations">LOCATIONS</NuxtLink>
        <NuxtLink to="/house">HOUSE</NuxtLink>
        <div 
          class="shop-popup" 
          @click="store.openShopPopup()"
          >CART({{ totalCount }})</div>
        <SwitchLang />
        <div class="close-scroll-nav" v-if="openNavScrollBlock" @click="openNavScrollBlock = !openNavScrollBlock"><SvgCloseIcon/></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/global/header.css';
</style>

<style>
.scroll-header svg circle{
    transition:all 0.4s;
}
header.header.header-white+.scroll-header.show-scroll-header-block.open svg circle{
  fill:#e8132d
}
header.header.header-white+.scroll-header svg circle{
    fill:#ffefef
}
.scroll-header .burger svg circle{
    fill: #e8132d !important;
}
</style>

<script setup>
import { store } from '/store';
const route = useRoute();
const scrollBlock = ref(false)
const openNavScrollBlock = ref(false)

const totalCount = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.count, 0)
)

const goTop = () => {
  if (route.href == '/') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
};

const scrollBlockVisible = () => {
  const scrollChange = 100;
  let scrollPosition = window.pageYOffset;
  if (scrollChange < scrollPosition && !scrollBlock.value) {
    scrollBlock.value = true
  } else if( scrollChange > scrollPosition && scrollBlock.value) {
    scrollBlock.value = false;
    openNavScrollBlock.value = false;

  }
}

onMounted(() => {
  const header = document.querySelector('header.header');

  window.addEventListener('scroll', scrollBlockVisible);

  if (header) {
    header.classList.remove('header-white');
  }

  onUnmounted(() => {
    window.removeEventListener('scroll', scrollBlockVisible);
  });
});
</script>
