<template>
    <div>
        <NuxtLayout>
            <CultureOurStoryTimelineIntroBlock/>
            <InnerRedBlock
                :title="t('title')"
                :textBtn="t('textBtn')"
                link="/culture"
            />
            <CultureOurStoryTimelineCardBlock/>
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });

useSeoMeta({
  title: 'Timeline | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});
</script>

<i18n lang="yaml">
en:
  title: "IB&B MEETMETHODE"
  textBtn: "OUR CULTURE"
nl:
  title: "IB&B MEETMETHODE"
  textBtn: "OUR CULTURE"
</i18n>