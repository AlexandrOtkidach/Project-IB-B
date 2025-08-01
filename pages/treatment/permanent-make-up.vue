<template>
    <div>
      <NuxtLayout>
        <InnerImageTextBlock
          image="/treatment/permanentMakeUp/permanent-intro.webp"
          imageMob="/treatment/permanentMakeUp/permanent-intro-mob.webp"
          :title="t('title')"
          :text="t('text')"
          :textBtn="t('textBtn')"
          link="/contactUs"
        />
        <InnerRedBlock
          :title="t('titleRed')"
        :textBtn="t('textBtnRed')"
          link="/culture"
        />
        <InnerImageNavBlock 
          :firstCol="{
            image:'/treatment/permanentMakeUp/image-nav-1.webp',
            imageMob:'/treatment/permanentMakeUp/image-nav-1-mob.webp',
            title:t('brows'),
            link:'/treatment/permanent-brows',
            textLink:t('readMore'),
          }"
          :secondCol="{
            image:'/treatment/permanentMakeUp/image-nav-2.webp',
            imageMob:'/treatment/permanentMakeUp/image-nav-2-mob.webp',
            title:t('eyes'),
            link:'/treatment/permanent-eyes',
            textLink:t('readMore'),
          }"
          :thirdCol="{
            image:'/treatment/permanentMakeUp/image-nav-3.webp',
            imageMob:'/treatment/permanentMakeUp/image-nav-3-mob.webp',
            title:t('lips'),
            link:'/treatment/permanent-lips',
            textLink:t('readMore'),
          }"
        />
        <WorkTogether/>
      </NuxtLayout>
    </div>
  </template>
  
<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Make Up | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "PERMANENT \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBtn: "CONTACT US"
  titleRed: "IB&B MEETMETHODE"
  textBtnRed: "OUR CULTURE"
  readMore: "READ MORE"
  brows: "BROWS"
  eyes: "EYES"
  lips: "LIPS"
nl:
  title: "PERMANENT \nMAKE UP"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  "
  textBtn: "CONTACT US"
  titleRed: "IB&B MEETMETHODE"
  textBtnRed: "OUR CULTURE"
  readMore: "READ MORE"
  brows: "BROWS"
  eyes: "EYES"
  lips: "LIPS"
</i18n>