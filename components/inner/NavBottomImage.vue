<template>
    <div class="nav-bottom-blocks">
        <div class="nav-bottom-block">
            <img :src="firstCol.image" alt="bottom nav image" class="max-md:hidden">
            <img :src="firstCol.imageMob" alt="bottom nav image" class="md:hidden">
            <div class="nav-bottom-content">
                <h3 class="nav-bottom-title">{{ firstCol.title }}</h3>
                <BtnLinkTransfer :text="firstCol.textLink" :link="firstCol.link" />
            </div>
        </div>
        <div class="nav-bottom-block">
            <img :src="secondCol.image" alt="bottom nav image" class="max-md:hidden">
            <img :src="secondCol.imageMob" alt="bottom nav image" class="md:hidden">
            <div class="nav-bottom-content">
                <h3 class="nav-bottom-title">{{ secondCol.title }}</h3>
                <BtnLinkTransfer :text="secondCol.textLink" :link="secondCol.link" />
            </div>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/inner/nav-bottom-block.css';
</style>

<script setup lang="ts">
const props = defineProps({
    firstCol: {
        type: Object as PropType<{
            image: string;
            imageMob: string;
            title: string;
            link: string;
            textLink: string;
            }>,
        required: true,
    },
    secondCol: {
        type: Object as PropType<{
            image: string;
            imageMob: string;
            title: string;
            link: string;
            textLink: string;
            }>,
        required: true,
    },
});
</script>