<template>
    <div>
        <div class="intro-text-block">
            <h2>{{t('title')}}</h2>
            <p>{{t('text')}}</p>
            <div class="bottom-text custom-container">
                <p>{{t('textBottom')}}</p>
                <p class="max-md:hidden">{{t('textBottom')}}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/culture/ourStory/introBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "INNER BEAUTY"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBottom: "Queens don't compete"
nl:
  title: "INNER BEAUTY"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBottom: "Queens don't compete"
</i18n>