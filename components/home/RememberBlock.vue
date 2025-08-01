<template>
  <div class="remember-block custom-container">
    <div class="image-block">
      <img src="/home/remember-image.webp" alt="image" class="max-md:hidden" loading="lazy"/>
      <img src="/home/remember-image-mob.webp" alt="image" class="md:hidden" loading="lazy"/>
    </div>
    <h3>{{ t('title') }}</h3>
  </div>
</template>

<style scoped>
@import '/assets/home/remember-block.css';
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
    const contentBlock = document.querySelector('.remember-block');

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
  title: "Remember everything you forgot"
nl:
  title: "Remember everything you forgot"
</i18n>