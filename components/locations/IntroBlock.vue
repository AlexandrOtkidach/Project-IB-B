<template>
    <div class="intro-block">
        <div class="intro-image-block">
            <img src="/locations/intro-image.webp" alt="image" class="max-md:hidden">
            <img src="/locations/intro-image-mob.webp" alt="image" class="md:hidden">
        </div>
        <div class="intro-content-block">
            <h2>{{t('title')}}</h2>
            <BtnLinkTransfer link="/contactUs" :text="t('textBtn')" classBtn="m-auto"/>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/locations/introBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "LOCATIONS"
  textBtn: "BOOK APPOINTMENT"
nl:
  title: "LOCATIONS"
  textBtn: "BOOK APPOINTMENT"
</i18n>