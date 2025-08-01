<template>
    <div class="intro-block custom-container">
        <div class="product-image-block">
            <img :src="product.image.url" alt="image product">
        </div>
        <div class="product-info-block">
            <div class="row-reviews">
                <div class="star-block">
                    <img src="/product/reviews-image.webp" alt="reviews image">
                    <div class="reviews-value" :style="`width:${reviews}%`">
                        <img src="/product/reviews-value.webp" alt="reviews image" >
                    </div>
                </div>
                <p>{{t('reviews')}}</p>
            </div>
            <h2 class="product-title">{{ product.title }}</h2>
            <p class="product-description">{{ product.description }}</p>
            <p class="product-price">€ {{ (product.price / 100).toFixed(2) }}</p>
            <div class="add-product-button" @click="addProduct" >{{t('addCard')}}</div>
        </div>
        <Transition name="slide-fade" mode="default">
            <div class="add-product-message" v-if="addProductMessage" :class="closeProductMessage ? 'close' : ''">
                <SvgDoneIcon/> | The item has been added to your shopping cart
            </div>
        </Transition>
    </div>
</template>

<style scoped>
@import '/assets/product/intro-block.css';
</style>

<script setup>
import { store } from '/store';
const props = defineProps({
    obj:{
        type:Object,
        required:true,
    }
})

const product = props.obj
const { t } = useI18n({ useScope: 'local' });

const reviews = product.rating*20 

const addProductMessage = ref(false)
const closeProductMessage = ref(false)


const addProduct = () => {
    store.addProductInShop(product)
     if(!addProductMessage.value){
        addProductMessage.value = true;
        setTimeout(()=>{
        closeProductMessage.value = true
        },1400)
        setTimeout(()=>{
        addProductMessage.value = false;
        closeProductMessage.value = false;
        },2000)
  }
}
</script>

<i18n lang="yaml">
en:
  addCard: "ADD TO CARD"
  reviews: "reviews"
nl:
  addCard: "ADD TO CARD"
  reviews: "reviews"
</i18n>