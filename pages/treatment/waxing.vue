<template>
    <div>
        <NuxtLayout>
            <InnerImageTextBlock
                image="/treatment/waxing/waxing-intro.webp"
                imageMob="/treatment/waxing/waxing-intro-mob.webp"
                :title="t('title')"
                :text="t('text')"
                :textBtn="t('textBtn')"
                link="/contactUs"
            />
            <InnerInfoBlock
                image="/treatment/waxing/waxing-info-1.webp"
                imageMob="/treatment/waxing/waxing-info-1-mob.webp"
                :title="t('firstInfoTitle')"
                :text="t('firstInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/waxing/waxing-info-2.webp"
                imageMob="/treatment/waxing/waxing-info-2-mob.webp"
                :title="t('secondInfoTitle')"
                :text="t('secondInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/waxing/waxing-info-3.webp"
                imageMob="/treatment/waxing/waxing-info-3-mob.webp"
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
                image:'/treatment/brow/banner-card-lashes.webp',
                imageMob:'/treatment/brow/banner-card-lashes-mob.webp',
                title:t('lashes'),
                link:'/treatment/lashes',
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
  title: 'Waxing | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "WAXING"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBtn: "CONTACT US"
  firstInfoTitle: "Client education:"
  firstInfoText: "Provide clients with information on how to care for their skin after waxing to prevent inflammation and irritation."
  secondInfoTitle: "Strive for continuous development:"
  secondInfoText: "Keep up with new trends and techniques in waxing, attend educational events and trainings for your staff to improve your services and stay on trend."
  thirdInfoTitle: "Feedback:"
  thirdInfoText: "Gather feedback from clients and use it to improve the service process and customer satisfaction in your salon."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  brows: "BROWS"
  lashes: "LASHES"
nl:
  title: "WAXING"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBtn: "CONTACT US"
  firstInfoTitle: "Client education:"
  firstInfoText: "Provide clients with information on how to care for their skin after waxing to prevent inflammation and irritation."
  secondInfoTitle: "Strive for continuous development:"
  secondInfoText: "Keep up with new trends and techniques in waxing, attend educational events and trainings for your staff to improve your services and stay on trend."
  thirdInfoTitle: "Feedback:"
  thirdInfoText: "Gather feedback from clients and use it to improve the service process and customer satisfaction in your salon."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  brows: "BROWS"
  lashes: "LASHES"
</i18n>