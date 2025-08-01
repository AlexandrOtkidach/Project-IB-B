<template>
    <div class="title-image-block">
        <h3>{{t('title')}}</h3>
        <img src="/house/image-1.webp" alt="image" class="max-md:hidden">
        <img src="/house/image-1-mob.webp" alt="image" class="md:hidden">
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
  title: "STORY ABOUT HOUSE"
nl:
  title: "STORY ABOUT HOUSE"
</i18n>