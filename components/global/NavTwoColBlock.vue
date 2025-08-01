<template>
  <div class="two-col-blocks custom-container">
    <NuxtLink :to="firstCol.link" class="col-block">
      <img
        :src="firstCol.bgImage"
        alt="background shop"
        :class="firstCol.blackFill ? 'brightness-50' : ''"
        class="max-md:hidden"
        loading="lazy"
      />
      <img
        :src="firstCol.bgImageMob"
        alt="background shop"
        :class="firstCol.blackFill ? 'brightness-50' : ''"
        class="md:hidden"
        loading="lazy"
      />
      <div class="col-block-content">
        <h3>{{ firstCol.text }}</h3>
      </div>
      <div class="col-block-image">
        <img
          :src="firstCol.smallImage"
          alt="image shop"
          class="max-md:hidden"
          loading="lazy"
        />
        <img
          :src="firstCol.smallImageMob"
          alt="image shop"
          class="md:hidden"
          loading="lazy"
        />
      </div>
    </NuxtLink>
    <NuxtLink :to="secondCol.link" class="col-block">
      <img
        :src="secondCol.bgImage"
        alt="background treatment"
        :class="secondCol.blackFill ? 'brightness-50' : ''"
        class="max-md:hidden"
        loading="lazy"
      />
      <img
        :src="secondCol.bgImageMob"
        alt="background treatment"
        :class="secondCol.blackFill ? 'brightness-50' : ''"
        class="md:hidden"
        loading="lazy"
      />
      <div class="col-block-content">
        <h3>{{ secondCol.text }}</h3>
      </div>
      <div class="col-block-image">
        <img
          :src="secondCol.smallImage"
          alt="image treatment"
          class="max-md:hidden"
          loading="lazy"
        />
        <img
          :src="secondCol.smallImageMob"
          alt="image treatment"
          class="md:hidden"
          loading="lazy"
        />
      </div>
    </NuxtLink>
  </div>
</template>

<style scoped>
@import '/assets/global/navTwoColBlock.css';
</style>

<script setup lang="ts">
const props = defineProps({
  firstCol: {
    type: Object as PropType<{
      bgImage: string;
      bgImageMob: string;
      smallImage: string;
      smallImageMob: string;
      text: string;
      link: string;
      blackFill?: boolean;
    }>,
    required: true,
  },
  secondCol: {
    type: Object as PropType<{
      bgImage: string;
      bgImageMob: string;
      smallImage: string;
      smallImageMob: string;
      text: string;
      link: string;
      blackFill?: boolean;
    }>,
    required: true,
  },
});
</script>
