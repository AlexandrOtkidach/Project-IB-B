<template>
    <div>
        <NuxtLayout>
            <HouseIntroBlock/>
            <HouseTitleImageBlock/>
            <InnerRowTextImageBlock
                :title="t('title1')"
                :text="t('text1')"
                link="/contactUs"
                :linkText="t('textBtn')"
                img="/house/card-1.webp"
                imgMob="/house/card-1-mob.webp"
            />
            <InnerRowTextImageBlock
                :title="t('title2')"
                :text="t('text2')"
                link="/contactUs"
                :linkText="t('textBtn')"
                img="/house/card-2.webp"
                imgMob="/house/card-2-mob.webp"
                :rightContent="true"
            />
            <InnerRowTextImageBlock
                :title="t('title3')"
                :text="t('text3')"
                link="/contactUs"
                :linkText="t('textBtn')"
                img="/house/card-3.webp"
                imgMob="/house/card-3-mob.webp"
            />
            <HouseFormBlock/>
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'House | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title1: "B2B"
  text1: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title2: "B2C"
  text2: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title3: "FRANCHISE"
  text3: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  textBtn: "CONTACT US"
nl:
  title1: "B2B"
  text1: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title2: "B2C"
  text2: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  title3: "FRANCHISE"
  text3: "Lorem ipsum dolor sit amet, consectetur aLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
  textBtn: "CONTACT US"
</i18n>