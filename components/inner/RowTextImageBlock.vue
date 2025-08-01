<template>
    <div class="row-block">
        <div class="row-image-block" :class="rightContent ? 'right-content' : ''">
            <img :src="img" alt="image" class="max-md:hidden">
            <img :src="imgMob" alt="image" class="md:hidden">
        </div>
        <div class="row-content-block">
            <h3>{{ title }}</h3>
            <p>{{ text }}</p>
            <BtnLinkTransfer v-if="link" :text="linkText" :link="link"/>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/inner/row-text-image-block.css';
</style>

<script setup>
const props = defineProps({
    title:{
        type:String,
        default:'',
    },
    text:{
        type:String,
        default:'',
    },
    img:{
        type:String,
        default:'',
    },
    imgMob:{
        type:String,
        default:'',
    },
    link:{
        type:String,
        default:'',
    },
    linkText:{
        type:String,
        default:'',
    },
    rightContent:{
        type:Boolean,
        default:false,
    }
})
</script>