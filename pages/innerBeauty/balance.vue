<template>
    <div>
        <NuxtLayout>
            <InnerIntroBeauty
                :title="t('title')"
                :subTitle="t('subTitle')"
                img="/innerBeauty/balance-image-1.webp"
                imgMob="/innerBeauty/balance-image-1-mob.webp"
            />
            <div class="text-block font-figtree max-md:mx-[45px] flex text-[16px] lg:text-[20px] xl:text-[28px] 2xl:text-[35px] min-h-[100vh] items-center justify-center text-center lg:max-w-[620px] xl:max-w-[820px] 2xl:max-w-[1020px] m-auto leading-[1.4] italic text-[#E8132D]">{{t('text')}}</div>
            <InnerRowTextImageBlock
                :title="t('block1Title')"
                :text="t('block1Text')"
                img="/innerBeauty/balance-card-1.webp"
                imgMob="/innerBeauty/balance-card-1-mob.webp"
            />
            <InnerRowTextImageBlock
                :title="t('block2Title')"
                :text="t('block2Text')"
                img="/innerBeauty/balance-card-2.webp"
                imgMob="/innerBeauty/balance-card-2-mob.webp"
                :rightContent="true"
            />
            <InnerTitleBannerText
                :title="t('bannerTitle')"
                :textFirst="t('bannerText.word1')"
                :textSecond="t('bannerText.word2')"
                :textThird="t('bannerText.word3')"
            />
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Balance | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "INNER BEAUTY"
  subTitle: "BALANCE"
  text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  block1Title: "EMOTIONAL WELL-BEING"
  block1Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  block2Title: "SPIRITUAL DEVELOPMENT"
  block2Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  bannerText:
    word1: "Balance"
    word2: "is"
    word3: "life"
  bannerTitle: "Balance helps us conserve our energy, be more productive, avoid burnout, and maintain a positive attitude toward life."
nl:
  title: "INNER BEAUTY"
  subTitle: "BALANCE"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  block1Title: "EMOTIONAL WELL-BEING"
  block1Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  block2Title: "SPIRITUAL DEVELOPMENT"
  block2Text: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  bannerText:
    word1: "Balance"
    word2: "is"
    word3: "life"
  bannerTitle: "Balance helps us conserve our energy, be more productive, avoid burnout, and maintain a positive attitude toward life."
</i18n>