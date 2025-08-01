<template>
  <div class="intro-block custom-container">
    <div class="intro-image-block">
      <img :src="image" alt="intro image block" class="max-md:hidden" loading="lazy"/>
      <img :src="imageMob" alt="intro image block" class="md:hidden" loading="lazy"/>
    </div>
    <div class="intro-content-block">
      <h2 class="intro-title">{{title}}</h2>
      <p class="intro-text">
        {{ text }}
      </p>
      <BtnLinkTransfer :link="link" :text="textBtn" />
    </div>
  </div>
</template>

<style scoped>
@import '/assets/inner/image-text-block.css';
</style>

<script setup>
const props = defineProps({
  image: {
    type: String,
    required: true,
  },
  imageMob: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
  text: {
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
</script>
