<template>
    <NuxtLink class="card-product" :to="link">
        <div class="image-block">
            <img :src="imageCard" alt="image product">
        </div>
        <div class="card-row">
            <p>{{name}}</p>
            <p>€ {{price}}</p>
        </div>
    </NuxtLink>
</template>

<style scoped>
@import '/assets/shop/card-block.css';
</style>

<script setup>
const props = defineProps({
    name:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        required:true,
    },
    imageCard:{
        type:String,
        required:true,
    },
    link:{
        type:String,
        required:true,
    }
})
</script>