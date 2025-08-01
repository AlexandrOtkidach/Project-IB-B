<template>
    <div>
        <NuxtLayout>
            <InnerImageTextBlock
                image="/treatment/lashes/lashes-intro.webp"
                imageMob="/treatment/lashes/lashes-intro-mob.webp"
                :title="t('title')"
                :text="t('text')"
                :textBtn="t('textBtn')"
                link="/contactUs"
            />
            <InnerInfoBlock
                image="/treatment/lashes/lashes-info-1.webp"
                imageMob="/treatment/lashes/lashes-info-1-mob.webp"
                :title="t('firstInfoTitle')"
                :text="t('firstInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/lashes/lashes-info-2.webp"
                imageMob="/treatment/lashes/lashes-info-2-mob.webp"
                :title="t('secondInfoTitle')"
                :text="t('secondInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/lashes/lashes-info-3.webp"
                imageMob="/treatment/lashes/lashes-info-3-mob.webp"
                :title="t('thirdInfoTitle')"
                :text="t('thirdInfoText')"
            />
            <InnerBigRedBlock
                :title="t('redTitle')"
                link="/contactUs"
                :textBtn="t('textBtn')"    
            />
            <InnerNavBottomImage 
            :firstCol="{
                image:'/treatment/brow/banner-card-brows.webp',
                imageMob:'/treatment/brow/banner-card-brows-mob.webp',
                title:t('brows'),
                link:'/treatment/brows',
                textLink:t('readMore'),
                }"
                :secondCol="{
                image:'/treatment/brow/banner-card-waxing.webp',
                imageMob:'/treatment/brow/banner-card-waxing-mob.webp',
                title:t('waxing'),
                link:'/treatment/waxing',
                textLink:t('readMore'),
                }"
            />
            <WorkTogether />
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Lashes | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "LASHES \nTREATMENT"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  firstInfoTitle: "Hygiene and safety:"
  firstInfoText: "Adhering to strict hygiene and safety standards is important to prevent possible infections and ensure client comfort during treatment."
  secondInfoTitle: "Comfort and Atmosphere:"
  secondInfoText: "Create a pleasant atmosphere in the salon, offering clients comfort and relaxation during their treatment to make them feel comfortable and relaxed."
  thirdInfoTitle: "Advertising and marketing:"
  thirdInfoText: "Actively market your salon through social media, local media and other channels to attract new clients and retain current clients."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  brows: "BROWS"
  waxing: "WAXING"
nl:
  title: "LASHES \nTREATMENT"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  firstInfoTitle: "Hygiene and safety:"
  firstInfoText: "Adhering to strict hygiene and safety standards is important to prevent possible infections and ensure client comfort during treatment."
  secondInfoTitle: "Comfort and Atmosphere:"
  secondInfoText: "Create a pleasant atmosphere in the salon, offering clients comfort and relaxation during their treatment to make them feel comfortable and relaxed."
  thirdInfoTitle: "Advertising and marketing:"
  thirdInfoText: "Actively market your salon through social media, local media and other channels to attract new clients and retain current clients."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  brows: "BROWS"
  waxing: "WAXING"
</i18n>