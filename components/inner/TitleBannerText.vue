<template>
    <div class="banner-text-block">
        <h3>{{ title }}</h3>
        <div class="row-text">
            <p>{{ textFirst }}</p>
            <p>{{ textSecond }}</p>
            <p>{{ textThird }}</p>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/inner/title-banner-text.css';
</style>

<script setup>
const props = defineProps({
    title:{
        type:String,
        default:''
    },
    textFirst:{
        type:String,
        default:''
    },
    textSecond:{
        type:String,
        default:''
    },
    textThird:{
        type:String,
        default:''
    },
})
</script>