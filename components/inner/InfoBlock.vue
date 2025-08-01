<template>
  <div class="info-block custom-container">
    <div class="info-content">
      <h3>{{ title }}</h3>
      <p>{{ text }}</p>
    </div>
    <div class="info-image">
      <img :src="image" alt="image" class="max-md:hidden" />
      <img :src="imageMob" alt="image mob" class="md:hidden"/>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/inner/info-block.css';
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
});
</script>
