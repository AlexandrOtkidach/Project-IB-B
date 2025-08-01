<template>
  <div>
    <NuxtLayout>
      <InnerIntroBeauty
        :title="t('title')"
        :subTitle="t('subTitle')"
        img="/innerBeauty/strength/image-1.webp"
        imgMob="/innerBeauty/strength/image-1-mob.webp"
      />
      <div
        class="text-block font-figtree m-auto flex min-h-[100vh] items-center justify-center text-center text-[16px] italic leading-[1.4] text-[#E8132D] max-md:mx-[45px] lg:max-w-[620px] lg:text-[20px] xl:max-w-[820px] xl:text-[28px] 2xl:max-w-[1020px] 2xl:text-[35px]"
      >
        {{t('text')}}
      </div>
      <InnerRowTextImageBlock
        :title="t('block1Title')"
        :text="t('block1Text')"
        img="/innerBeauty/strength/card-1.webp"
        imgMob="/innerBeauty/strength/card-1-mob.webp"
      />
      <InnerRowTextImageBlock
        :title="t('block2Title')"
        :text="t('block2Text')"
        img="/innerBeauty/strength/card-2.webp"
        imgMob="/innerBeauty/strength/card-2-mob.webp"
        :rightContent="true"
      />
      <InnerTitleBannerText
        :title="t('bannerTitle')"
        :textFirst="t('bannerText.word1')"
        :textSecond="t('bannerText.word2')"
        :textThird="t('bannerText.word3')"
      />
      <WorkTogether />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Strength | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "INNER BEAUTY"
  subTitle: "STRENGTH"
  text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  block1Title: "EMOTIONAL POWER"
  block1Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  block2Title: "MENTAL POWER"
  block2Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  bannerText:
    word1: "Strength is"
    word2: "a complex"
    word3: "concept"
  bannerTitle: "Srength is not just physical power, but an inner quality that helps us overcome life's challenges and strive to achieve our goals."
nl:
  title: "INNER BEAUTY"
  subTitle: "STRENGTH"
  text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  block1Title: "EMOTIONAL POWER"
  block1Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  block2Title: "MENTAL POWER"
  block2Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  bannerText:
    word1: "Strength is"
    word2: "a complex"
    word3: "concept"
  bannerTitle: "Srength is not just physical power, but an inner quality that helps us overcome life's challenges and strive to achieve our goals."
</i18n>