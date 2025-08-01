<template>
    <div class="discover-block">
        <div class="discover-mob-image md:hidden" >
            <img src="/locations/discover-image-1-mob.webp" alt="image">
        </div>
        <h3>{{t('title')}}</h3>
        <div class="discover-image-block">
            <img src="/locations/discover-image-1.webp" alt="image" class="max-md:hidden">
            <img src="/locations/discover-image-2.webp" alt="image" class="max-md:hidden">
            <img src="/locations/discover-image-2-mob.webp" alt="image" class="md:hidden">
        </div>
    </div>
</template>

<style scoped>
@import '/assets/locations/discoverBlock.css';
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
  setTimeout(() => {
    cta = gsap.context(() => {
      const contentBlock = document.querySelector('.discover-block');

      gsap.from(contentBlock, {
        scrollTrigger: {
          trigger: contentBlock,
          start: checkMob.value ? 'top-=40 top' : 'top-=90 top',
          end: checkMob.value ? 'bottom-=40 top' : `bottom-=90 top`,
          toggleClass: 'header-change-color',
        },
      });
    });
  }, 50);
  onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
    cta.revert();
  });
});
</script>

<i18n lang="yaml">
en:
  title: "DISCOVER IB&B ANYTIME AND EVERYWERE"
nl:
  title: "DISCOVER IB&B ANYTIME AND EVERYWERE"
</i18n>