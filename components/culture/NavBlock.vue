<template>
  <div class="image-nav-blocks">
    <div class="image-nav-block">
      <div class="bg-image">
        <img src="/culture/culture-image-1.webp" alt="image" class="max-md:hidden"/>
        <img src="/culture/culture-image-1-mob.webp" alt="image" class="md:hidden"/>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div class="image-nav-content">
        <h4>{{t('titleStory')}}</h4>
        <BtnLinkTransfer :text="t('textBtn')" link="/culture/our-story" />
      </div>
    </div>
    <div class="image-nav-block">
      <div class="bg-image">
        <img src="/culture/culture-image-1.webp" alt="image" class="max-md:hidden"/>
        <img src="/culture/culture-image-2-mob.webp" alt="image" class="md:hidden"/>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div class="image-nav-content">
        <h4>{{t('titleTeam')}}</h4>
        <BtnLinkTransfer :text="t('textBtn')" link="/culture/meet-the-team" />
      </div>
    </div>
    <div class="image-nav-block">
      <div class="bg-image">
        <img src="/culture/culture-image-3.webp" alt="image" class="max-md:hidden"/>
        <img src="/culture/culture-image-3-mob.webp" alt="image" class="md:hidden"/>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div class="image-nav-content">
        <h4>{{t('titleTimeline')}}</h4>
        <BtnLinkTransfer :text="t('textBtn')" link="/culture/timeline" />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/culture/navBlock.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  titleStory: "OUR STORY"
  titleTeam: "OUR TEAM"
  titleTimeline: "TIMELINE"
  textBtn: "READ MORE"
nl:
  titleStory: "OUR STORY"
  titleTeam: "OUR TEAM"
  titleTimeline: "TIMELINE"
  textBtn: "READ MORE"
</i18n>