<template>
  <div class="intro-text-block">
    <h2>{{t('title')}}</h2>
    <h4>{{t('subTitle')}}</h4>
    <p>
      {{t('text')}}
    </p>
  </div>
</template>

<style scoped>
@import '/assets/culture/introBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "CULTURE"
  subTitle: "Queens don't compete"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit
      amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua."
nl:
  title: "CULTURE"
  subTitle: "Queens don't compete"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit
      amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua."
</i18n>