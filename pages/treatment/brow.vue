<template>
  <div>
    <NuxtLayout>
      <InnerImageTextBlock
        image="/treatment/brow/brow-intro.webp"
        imageMob="/treatment/brow/brow-intro-mob.webp"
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
          image:'/treatment/brow/image-nav-1.webp',
          imageMob:'/treatment/brow/image-nav-1-mob.webp',
          title:t('brows'),
          link:'/treatment/brows',
          textLink:t('readMore'),
        }"
        :secondCol="{
          image:'/treatment/brow/image-nav-2.webp',
          imageMob:'/treatment/brow/image-nav-2-mob.webp',
          title:t('lashes'),
          link:'/treatment/lashes',
          textLink:t('readMore'),
        }"
        :thirdCol="{
          image:'/treatment/brow/image-nav-3.webp',
          imageMob:'/treatment/brow/image-nav-3-mob.webp',
          title:t('waxing'),
          link:'/treatment/waxing',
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
  title: 'Brow | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>


<i18n lang="yaml">
en:
  title: "BROW \nTREATMENT"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  titleRed: "IB&B MEETMETHODE"
  textBtnRed: "OUR CULTURE"
  readMore: "READ MORE"
  brows: "BROWS"
  lashes: "LASHES"
  waxing: "WAXING"
nl:
  title: "BROW \nTREATMENT"
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua."
  textBtn: "CONTACT US"
  titleRed: "IB&B MEETMETHODE"
  textBtnRed: "OUR CULTURE"
  readMore: "READ MORE"
  brows: "BROWS"
  lashes: "LASHES"
  waxing: "WAXING"
</i18n>