<template>
  <div class="image-nav-block">
    <div class="image-nav-col">
      <img :src="firstCol.image" alt="image nav" class="max-md:hidden" loading="lazy"/>
      <img :src="firstCol.imageMob" alt="image nav" class="md:hidden" loading="lazy"/>
      <div class="image-nav-content">
        <h3>{{ firstCol.title }}</h3>
        <BtnLinkTransfer :text="firstCol.textLink" :link="firstCol.link" />
      </div>
    </div>
    <div class="image-nav-col">
      <img :src="secondCol.image" alt="image nav" class="max-md:hidden" loading="lazy"/>
      <img :src="secondCol.imageMob" alt="image nav" class="md:hidden" loading="lazy"/>
      <div class="image-nav-content">
        <h3>{{ secondCol.title }}</h3>
        <BtnLinkTransfer :text="secondCol.textLink" :link="secondCol.link" />
      </div>
    </div>
    <div class="image-nav-col">
      <img :src="thirdCol.image" alt="image nav" class="max-md:hidden" loading="lazy"/>
      <img :src="thirdCol.imageMob" alt="image nav" class="md:hidden" loading="lazy"/>
      <div class="image-nav-content">
        <h3>{{ thirdCol.title }}</h3>
        <BtnLinkTransfer :text="thirdCol.textLink" :link="thirdCol.link" />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/inner/image-nav-block.css';
</style>

<script setup lang="ts">
const props = defineProps({
  firstCol: {
    type: Object as PropType<{
      image: string;
      imageMob: string;
      title: string;
      link: string;
      textLink: string;
    }>,
    required: true,
  },
  secondCol: {
    type: Object as PropType<{
      image: string;
      imageMob: string;
      title: string;
      link: string;
      textLink: string;
    }>,
    required: true,
  },
  thirdCol: {
    type: Object as PropType<{
      image: string;
      imageMob: string;
      title: string;
      link: string;
      textLink: string;
    }>,
    required: true,
  },
});
</script>
