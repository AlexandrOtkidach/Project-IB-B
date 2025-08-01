<template>
  <div class="cards-block custom-container">
    <div class="card-block">
      <img
        src="/culture/timeline/card-image-1.webp"
        alt="image"
        class="max-md:hidden"
      />
      <img
        src="/culture/timeline/card-image-1-mob.webp"
        alt="image"
        class="md:hidden"
      />
      <NuxtLink to="/">{{t('seeMore')}}</NuxtLink>
    </div>
    <div class="card-block">
      <img
        src="/culture/timeline/card-image-2.webp"
        alt="image"
        class="max-md:hidden"
      />
      <img
        src="/culture/timeline/card-image-2-mob.webp"
        alt="image"
        class="md:hidden"
      />
      <NuxtLink to="/">{{t('seeMore')}}</NuxtLink>
    </div>
    <div class="card-block">
      <img
        src="/culture/timeline/card-image-3.webp"
        alt="image"
        class="max-md:hidden"
      />
      <img
        src="/culture/timeline/card-image-3-mob.webp"
        alt="image"
        class="md:hidden"
      />
      <NuxtLink to="/">{{t('seeMore')}}</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/culture/timeline/card-block.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  seeMore: "see more"
nl:
  seeMore: "Queens don't compete"
</i18n>