<template>
    <div>
        <NuxtLayout>
            <InnerBeautyIntroBlock/>
            <InnerBeautyTitleImageBlock/>
            <InnerRowTextImageBlock
                :title="t('title1')"
                :text="t('text1')"
                link="/innerBeauty/balance"
                img="/innerBeauty/row-image-1.webp"
                imgMob="/innerBeauty/row-image-1-mob.webp"
                :linkText="t('textBtn')"
            />
            <InnerRowTextImageBlock
                :title="t('title2')"
                :text="t('text2')"
                link="/innerBeauty/strength"
                :linkText="t('textBtn')"
                img="/innerBeauty/row-image-2.webp"
                imgMob="/innerBeauty/row-image-2-mob.webp"
                :rightContent="true"
            />
            <InnerRowTextImageBlock
                :title="t('title3')"
                :text="t('text3')"
                link="/innerBeauty/mindfulness"
                :linkText="t('textBtn')"
                img="/innerBeauty/row-image-3.webp"
                imgMob="/innerBeauty/row-image-3-mob.webp"
            />
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Beauty | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
}); 
</script>

<i18n lang="yaml">
en:
  title1: "BALANCE"
  text1: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title2: "STRENGTH"
  text2: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title3: "MINDFULNESS"
  text3: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  textBtn: "READ MORE"
nl:
  title1: "BALANCE"
  text1: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title2: "STRENGTH"
  text2: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title3: "MINDFULNESS"
  text3: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  textBtn: "READ MORE"
</i18n>