<template>
    <div class="big-red-block">
        <h3>{{title}}</h3>
        <BtnLinkTransfer :text="textBtn" :link="link" colorClass="white"/>
    </div>
</template>

<style scoped>
@import '/assets/inner/big-red-block.css';
</style>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  textBtn: {
    type: String,
    default: '',
  },
  link: {
    type: String,
    default: '/',
  },
});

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
      const contentBlock = document.querySelector('.big-red-block');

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