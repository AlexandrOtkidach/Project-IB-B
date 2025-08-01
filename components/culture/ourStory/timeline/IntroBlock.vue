<template>
  <div class="timeline-intro-block">
    <div class="timeline-title-block">
      <h2>{{t('title')}}</h2>
      <p>{{t('text')}}</p>
    </div>
    <div class="timeline-blocks custom-container">
      <div class="timeline-col max-md:!hidden">
        <div class="timeline-block">
          <h3>2020</h3>
          <p>{{t('textBlock1')}}</p>
          <img src="/culture/timeline/image-block-1.webp" alt="image" />
        </div>
        <div class="timeline-block">
          <h3>2022</h3>
          <p>{{t('textBlock3')}}</p>
          <img src="/culture/timeline/image-block-3.webp" alt="image" class="brightness-75"/>
        </div>
      </div>
      <div class="timeline-col max-md:!hidden">
        <div class="timeline-block">
          <h3>2021</h3>
          <p>{{t('textBlock2')}}</p>
          <img src="/culture/timeline/image-block-2.webp" alt="image" />
        </div>
        <div class="timeline-block">
          <h3>2023</h3>
          <p>{{t('textBlock4')}}</p>
          <img src="/culture/timeline/image-block-4.webp" alt="image" />
        </div>
      </div>
      <div class="timeline-mob md:!hidden">
        <div class="timeline-block">
          <h3>2020</h3>
          <p>{{t('textBlock1')}}</p>
          <img src="/culture/timeline/image-block-1-mob.webp" alt="image" />
        </div>
        <div class="timeline-block">
          <h3>2021</h3>
          <p>{{t('textBlock2')}}</p>
          <img src="/culture/timeline/image-block-2-mob.webp" alt="image" />
        </div>
        <div class="timeline-block">
          <h3>2022</h3>
          <p>{{t('textBlock3')}}</p>
          <img src="/culture/timeline/image-block-3-mob.webp" alt="image" class="brightness-75"/>
        </div>
        <div class="timeline-block">
          <h3>2023</h3>
          <p>{{t('textBlock4')}}</p>
          <img src="/culture/timeline/image-block-4-mob.webp" alt="image" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/culture/timeline/intro-block.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "TIMELINE"
  text: "Queens don't compete"
  textBlock1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock4: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
nl:
  title: "TIMELINE"
  text: "Queens don't compete"
  textBlock1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  textBlock4: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
</i18n>