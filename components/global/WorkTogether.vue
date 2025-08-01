<template>
  <div class="work-together-block">
    <div class="work-top-block"></div>
    <div class="work-content">
      <img src="/lotus.png" alt="lotus image" loading="lazy"/>
      <a href="mailto:test@gmail.com" class="title-work">{{t('title')}}</a>
      <p class="text-work">{{t('text')}}</p>
    </div>
    <div class="work-footer-block">
      <div class="year">{{t('year')}}</div>
      <div class="instagram">{{t('instagram')}}</div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/work.css';
</style>

<style>
.work-together-block .burger-button svg circle {
  fill: #e8132d;
}
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "COME TO US"
  text: "Stay salty"
  instagram: "instagram"
  year: "2025"
nl:
  title: "COME TO US"
  text: "Stay salty"
  instagram: "instagram"
  year: "2025"
</i18n>