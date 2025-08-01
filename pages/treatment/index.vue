<template>
    <div>
       <NuxtLayout>
           <TreatmentIntroBlock/>
           <NavTwoColBlock 
           :firstCol="{
               blackFill:true,
               bgImage:'/treatment/col-first.webp',
               bgImageMob:'/treatment/col-first-mob.webp',
               smallImage:'/treatment/col-first-small.webp',
               smallImageMob:'/treatment/col-first-small-mob.webp',
               text:t('brow'),
               link:'/treatment/brow'
           }"
           :secondCol="{
               blackFill:true,
               bgImage:'/treatment/col-second.webp',
               bgImageMob:'/treatment/col-second-mob.webp',
               smallImage:'/treatment/col-second-small.webp',
               smallImageMob:'/treatment/col-second-small-mob.webp',
               text:(checkMob ? t('permanentMob') : t('permanent')),
               link:'/treatment/permanent-make-up'
           }"
           />
           <TreatmentJoinHouse/>
           <RunningLine :text="t('runningLine')" id="Enjoy" :duration="60" direction='left'/>
           <RunningLine :text="t('runningLineSecond')" id="Stand" :duration="60" direction='right' :redBlock="true"/>
           <WorkTogether/>
       </NuxtLayout>
   </div>
</template>

<script setup>
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Treatment | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});

const checkMob = ref(true);
const updateCheckMob = () => {
  checkMob.value = document.documentElement.clientWidth < 766;
};
onBeforeMount(() => {
  updateCheckMob();
});

onMounted(() => {
    window.addEventListener('resize', updateCheckMob);
    onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
  });
});
</script>

<i18n lang="yaml">
en:
  brow: "BROW"
  permanent: "PERMANENT make up"
  permanentMob: "PERMANENT"
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
nl:
  brow: "BROW"
  permanent: "PERMANENT make up"
  permanentMob: "PERMANENT"
  runningLine: "ENJOY THE POWDER "
  runningLineSecond: "STAND STILL "
</i18n>