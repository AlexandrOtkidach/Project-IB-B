<template>
    <div class="title-image-block">
        <h3>{{t('title')}}</h3>
        <img src="/innerBeauty/beauty-image-1.webp" alt="image" class="max-md:hidden">
        <img src="/innerBeauty/beauty-image-1-mob.webp" alt="image" class="md:hidden">
    </div>
</template>

<style scoped>
@import '/assets/innerBeauty/title-image-block.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "Safe the Queen"
nl:
  title: "Safe the Queen"
</i18n>