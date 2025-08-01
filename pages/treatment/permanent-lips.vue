<template>
    <div>
        <NuxtLayout>
            <InnerImageTextBlock
                image="/treatment/lips/lips-intro.webp"
                imageMob="/treatment/lips/lips-intro-mob.webp"
                :title="t('title')"
                :text="t('text')"
                :textBtn="t('textBtn')"
                link="/contactUs"
            />
            <InnerInfoBlock
                image="/treatment/lips/lips-info-1.webp"
                imageMob="/treatment/lips/lips-info-1-mob.webp"
                :title="t('firstInfoTitle')"
                :text="t('firstInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/lips/lips-info-2.webp"
                imageMob="/treatment/lips/lips-info-2-mob.webp"
                :title="t('secondInfoTitle')"
                :text="t('secondInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/lips/lips-info-3.webp"
                imageMob="/treatment/lips/lips-info-3-mob.webp"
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
                image:'/treatment/brow/banner-card-brows-make-up.webp',
                imageMob:'/treatment/brow/banner-card-brows-make-up-mob.webp',
                title:t('brows'),
                link:'/treatment/permanent-brows',
                textLink:t('readMore'),
            }"
            :secondCol="{
                image:'/treatment/brow/banner-card-eyes.webp',
                imageMob:'/treatment/brow/banner-card-eyes-mob.webp',
                title:t('eyes'),
                link:'/treatment/permanent-eyes',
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
  title: 'Lips | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "LIPS \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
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
  eyes: "EYES"
nl:
  title: "LIPS \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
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
  eyes: "EYES"
</i18n>