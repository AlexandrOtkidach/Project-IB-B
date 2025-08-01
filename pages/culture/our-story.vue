<template>
    <div>
        <NuxtLayout>
            <CultureOurStoryIntroBlock/>
            <CultureOurStoryTitleImageBlock/>
            <div class="text-block font-figtree max-md:mx-[45px] flex text-[16px] lg:text-[20px] xl:text-[28px] 2xl:text-[35px] min-h-[100vh] items-center justify-center text-center lg:max-w-[620px] xl:max-w-[820px] 2xl:max-w-[1020px] m-auto leading-[1.4] italic text-[#E8132D]">{{t('textFirst')}}</div>
            <img src="/culture/story/story-banner-1.webp" alt="banner" class="max-md:hidden w-full">
            <img src="/culture/story/story-banner-1-mob.webp" alt="banner mobile" class="md:hidden w-full">
            <div class="text-block font-figtree max-md:mx-[45px] flex text-[16px] lg:text-[20px] xl:text-[28px] 2xl:text-[35px] min-h-[100vh] items-center justify-center text-center lg:max-w-[620px] xl:max-w-[820px] 2xl:max-w-[1020px] m-auto leading-[1.4] italic text-[#E8132D]">{{t('textSecond')}}</div>
            <img src="/culture/story/story-banner-2.webp" alt="banner" class="max-md:hidden w-full">
            <img src="/culture/story/story-banner-2-mob.webp" alt="banner mobile" class="md:hidden w-full">
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Our Story | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  textFirst: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textSecond: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
nl:
  textFirst: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textSecond: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
</i18n>