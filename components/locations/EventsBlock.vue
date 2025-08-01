<template>
    <div class="events-block">
        <div class="events-content-block">
            <h2>{{t('title')}}</h2>
            <BtnLinkTransfer link="/contactUs" :text="t('textBtn')" classBtn="m-auto"/>
        </div>
        <div class="events-image-block">
            <img src="/locations/events-image.webp" alt="image" class="max-md:hidden">
            <img src="/locations/events-image-mob.webp" alt="image" class="md:hidden">
        </div>
    </div>
</template>

<style scoped>
@import '/assets/locations/eventsBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "EVENTS"
  textBtn: "CONTACT US"
nl:
  title: "EVENTS"
  textBtn: "CONTACT US"
</i18n>