<template>
  <NuxtLink
    :to="link"
    class="button-route-style"
    :class="`${colorClass}-button ${classBtn}`"
  >
    {{ text }}
  </NuxtLink>
</template>

<style scoped>
@import '/assets/global/button-link.css';
</style>

<script setup>
const props = defineProps({
  link: {
    type: String,
    default: '/',
  },
  text: {
    type: String,
    default: '',
  },
  colorClass: {
    type: String,
    default: 'red',
  },
  classBtn: {
    type: String,
    default: '',
  },
});
</script>
