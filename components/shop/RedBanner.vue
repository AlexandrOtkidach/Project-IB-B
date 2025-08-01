<template>
    <div class="red-banner-block">
        <h3>{{t('title')}}</h3>
        <NuxtLink to="/culture">{{t('textBtn')}}</NuxtLink>
        <img src="/shop/red-image-1.webp" alt="image banner" class="image-red-banner image-1 max-md:!hidden">
        <img src="/shop/red-image-2.webp" alt="image banner" class="image-red-banner image-2 max-md:!hidden">
        <img src="/shop/red-image-1-mob.webp" alt="image banner" class="image-red-banner image-1 md:!hidden">
        <img src="/shop/red-image-2-mob.webp" alt="image banner" class="image-red-banner image-2 md:!hidden">
    </div>
</template>

<style scoped>
@import '/assets/shop/red-banner.css';
</style>

<script setup>
const { t } = useI18n({ useScope: 'local' });
const checkMob = ref(true);
const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp();
let cta;

const updateCheckMob = () => {
  checkMob.value = document.documentElement.clientWidth < 766;
};
onBeforeMount(() => {
  updateCheckMob();
});

onMounted(() => {
  window.addEventListener('resize', updateCheckMob);
  cta = gsap.context(() => {
    const contentBlock = document.querySelector('.red-banner-block');

    gsap.from(contentBlock, {
      scrollTrigger: {
        trigger: contentBlock,
        start: checkMob.value ? 'top-=40 top' : 'top-=90 top',
        end: checkMob.value ? 'bottom-=40 top' : `bottom-=90 top`,
        toggleClass: 'header-change-color',
      },
    });
  });
  onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
    cta.revert();
  });
});
</script>

<i18n lang="yaml">
en:
  title: "WE ARE NOT ANOTHER PLAYER IN THE BEAUTY INDUSTRY"
  textBtn: "OUR CULTURE"
nl:
  title: "WE ARE NOT ANOTHER PLAYER IN THE BEAUTY INDUSTRY"
  textBtn: "OUR CULTURE"
</i18n>