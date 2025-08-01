<template>
  <div class="intro-beauty-block">
    <h2>{{ title }}</h2>
    <h3>{{ subTitle }}</h3>
    <img :src="img" alt="image" class="max-md:hidden" />
    <img :src="imgMob" alt="image" class="md:hidden" />
  </div>
</template>

<style scoped>
@import '/assets/inner/intro-beauty.css';
</style>

<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  subTitle: {
    type: String,
    default: '',
  },
  img: {
    type: String,
    default: '',
  },
  imgMob: {
    type: String,
    default: '',
  },
});
</script>
