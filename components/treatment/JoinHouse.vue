<template>
    <div class="join-block custom-container">
        <div class="image-block">
            <img src="/treatment/join-image.webp" alt="image" class="max-md:hidden" loading="lazy">
            <img src="/treatment/join-image-mob.webp" alt="image" class="md:hidden" loading="lazy">
        </div>
        <div class="join-content">
            <h3>{{t('title')}}</h3>
            <NuxtLink to="/house">{{t('link')}}</NuxtLink>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/treatment/joinHouse.css';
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
  setTimeout(()=>{
    cta = gsap.context(() => {
      const contentBlock = document.querySelector('.join-block');

      gsap.from(contentBlock, {
        scrollTrigger: {
          trigger: contentBlock,
          start: checkMob.value ? 'top-=40 top' : 'top-=90 top',
          end: checkMob.value ? 'bottom-=40 top' : `bottom-=90 top`,
          toggleClass: 'header-change-color',
        },
      });
    });
  },50)
  onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
    cta.revert();
  });
});

</script> 

<i18n lang="yaml">
en:
  title: "JOIN HOUSE OF IB&B"
  link: "our house"
nl:
  title: "JOIN HOUSE OF IB&B"
  link: "our house"
</i18n>