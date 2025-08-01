<template>
    <div>
        <NuxtLayout>
            <InnerImageTextBlock
                image="/treatment/browsMakeUp/brows-intro.webp"
                imageMob="/treatment/browsMakeUp/brows-intro-mob.webp"
                :title="t('title')"
                :text="t('text')"
                :textBtn="t('textBtn')"
                link="/contactUs"
            />
            <InnerInfoBlock
                image="/treatment/browsMakeUp/brows-info-1.webp"
                imageMob="/treatment/browsMakeUp/brows-info-1-mob.webp"
                :title="t('firstInfoTitle')"
                :text="t('firstInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/browsMakeUp/brows-info-2.webp"
                imageMob="/treatment/browsMakeUp/brows-info-2-mob.webp"
                :title="t('secondInfoTitle')"
                :text="t('secondInfoText')"
            />
            <InnerInfoBlock
                image="/treatment/browsMakeUp/brows-info-3.webp"
                imageMob="/treatment/browsMakeUp/brows-info-3-mob.webp"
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
                image:'/treatment/brow/banner-card-eyes.webp',
                imageMob:'/treatment/brow/banner-card-eyes-mob.webp',
                title:t('eyes'),
                link:'/treatment/permanent-eyes',
                textLink:t('readMore'),
                }"
                :secondCol="{
                image:'/treatment/brow/banner-card-lips.webp',
                imageMob:'/treatment/brow/banner-card-lips-mob.webp',
                title:t('lips'),
                link:'/treatment/permanent-lips',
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
  title: 'Brows | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "BROWS \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  firstInfoTitle: "Professional skills and training:"
  firstInfoText: "Our staff must be highly professional and trained in eyebrow grooming, including shaping, tinting and styling techniques."
  secondInfoTitle: "Quality of service and products:"
  secondInfoText: "We use only the highest quality products and equipment to provide clients with the best results and prevent possible allergic reactions."
  thirdInfoTitle: "Personalized approach"
  thirdInfoText: "Our staff is able to communicate with clients, find out their preferences and expectations to offer customized solutions to meet their needs."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  eyes: "EYES"
  lips: "LIPS"
nl:
  title: "BROWS \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  firstInfoTitle: "Professional skills and training:"
  firstInfoText: "Our staff must be highly professional and trained in eyebrow grooming, including shaping, tinting and styling techniques."
  secondInfoTitle: "Quality of service and products:"
  secondInfoText: "We use only the highest quality products and equipment to provide clients with the best results and prevent possible allergic reactions."
  thirdInfoTitle: "Personalized approach"
  thirdInfoText: "Our staff is able to communicate with clients, find out their preferences and expectations to offer customized solutions to meet their needs."
  redTitle: "Queens don't \ncompete"
  readMore: "READ MORE"
  eyes: "EYES"
  lips: "LIPS"
</i18n>