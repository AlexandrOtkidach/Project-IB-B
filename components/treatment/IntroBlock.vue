<template>
    <div class="intro-block">
        <img src="/treatment/treatment-banner.webp" alt="banner" class="max-md:hidden">
        <img src="/treatment/treatment-banner-mob.webp" alt="banner" class="md:hidden">
        <div class="intro-content custom-container">
            <div class="col-block">
                <h2>{{t('title')}}</h2>
                <h3>{{t('subTitle')}}</h3>
            </div>
            <div class="col-block">
                <p>{{t('text')}}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/treatment/introBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "TREATMENT"
  subTitle: "Queens don't compete"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
nl:
  title: "TREATMENT"
  subTitle: "Queens don't compete"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
</i18n>