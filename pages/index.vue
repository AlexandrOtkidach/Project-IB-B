<template>
  <div>
    <NuxtLayout>
        <HomeIntroBlock/>
        <NavTwoColBlock 
          :firstCol="{
            bgImage:'/home/bg-shop.webp',
            bgImageMob:'/home/bg-shop-mob.webp',
            smallImage:'/home/image-shop.webp',
            smallImageMob:'/home/image-shop.webp',
            text:t('shop'),
            link:'/shop'
          }"
          :secondCol="{
            blackFill:true,
            bgImage:'/home/bg-treatment.webp',
            bgImageMob:'/home/bg-treatment-mob.webp',
            smallImage:'/home/image-treatment.webp',
            smallImageMob:'/home/image-treatment.webp',
            text:t('treatment'),
            link:'/treatment'
          }"
        />
        <HomeRememberBlock />
        <RunningLine :text="t('runningLine')" id="Enjoy" :duration="60" direction='left'/>
        <RunningLine :text="t('runningLineSecond')" id="Stand" :duration="60" direction='right' :redBlock="true"/>
        <WorkTogether/>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  shop: "SHOP"
  treatment: "TREATMENT"
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
nl:
  shop: "SHOP"
  treatment: "TREATMENT"
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
</i18n>