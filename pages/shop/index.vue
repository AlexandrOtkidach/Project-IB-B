<template>
    <div>
        <NuxtLayout>
            <ShopIntroBlock/>
            <ShopMarketplaceBlock/>
            <ShopRedBanner/>
            <RunningLine :text="t('runningLine')" id="Enjoy" :duration="60" direction='left'/>
            <RunningLine :text="t('runningLineSecond')" id="Stand" :duration="60" direction='right' :redBlock="true"/>
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Shop | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>


<i18n lang="yaml">
en:
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
nl:
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
</i18n>