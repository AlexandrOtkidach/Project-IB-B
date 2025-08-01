<template>
    <div class="title-image-block">
        <h3>{{t('title')}}</h3>
        <img src="/culture/story/title-image.webp" alt="image">
    </div>
</template>

<style scoped>
@import '/assets/culture/ourStory/title-image-block.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "Don't stop till you get enough"
nl:
  title: "Don't stop till you get enough"
</i18n>