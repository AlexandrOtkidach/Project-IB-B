<template>
<div class="shop-wrap custom-container" @click="store.closeShopPopup()">
        <div class="shop-block" @click.stop>
            <div class="shop-header">
                <h3>{{t('title')}}</h3>
                <div class="close-shop" @click="store.closeShopPopup()">
                    <SvgCloseIcon/>
                </div>
            </div>
            <div class="shop-body">
                <Transition name="slide-fade" mode="default">
                    <div class="basket-list" v-if="totalCount">
                        <div class="row-product" v-for="(item,index) in basket" :key="index">
                            <div class="image-product">
                                <img :src="item.image.url" alt="image product">
                            </div>
                            <div class="info-product">
                                <p class="title-product">{{ item.title }}</p>
                                <p class="volume-product">{{ item.volume }}</p>
                                <div class="price-product md:!hidden max-md:!block">
                                    € {{ (item.price / 100).toFixed(2) }}
                                </div>
                                <div class="count-product md:!hidden max-md:!flex">
                                    <div class="change-count remove-count-product" @click="removeProduct(item)">-</div>
                                    {{ item.count }}
                                    <div class="change-count add-count-product" @click="addProduct(item)">+</div>
                                </div>
                            </div>
                            <div class="count-product">
                                <div class="change-count remove-count-product" @click="removeProduct(item)">-</div>
                                {{ item.count }}
                                <div class="change-count add-count-product" @click="addProduct(item)">+</div>
                            </div>
                            <div class="price-product">
                                € {{ (item.price / 100).toFixed(2) }}
                            </div>
                            <div class="remove-product" @click="removeFullProduct(item.id)">
                                <img src="/basket-icon.webp" alt="basket image">
                            </div>
                        </div>
                    </div>
                </Transition>
                <Transition name="slide-fade" mode="default">
                    <div class="basket-result" v-if="totalCount">
                        <div class="price-list">
                            <div class="product-prise-value" v-for="(product,index) in basket" :key="`price-${index}`">
                                <p>{{ product.title }}</p>
                                <p>€{{ (product.price * product.count / 100).toFixed(2) }}</p>
                            </div>
                        </div>
                        <div class="final-price-block">
                                <p>{{t('totalAmount')}}</p>
                                <p>€ {{ totalPrice.toFixed(2) }}</p>
                        </div>
                        <BtnLinkTransfer @click="store.closeShopPopup()" to="/requestPage" text="PLACE AN ORDER" classBtn="!w-full"/>
                    </div>
                </Transition>
                <Transition name="slide-fade" mode="default">
                    <div class="shop-body-without-product" v-if="!totalCount">
                        <p>You have no added products</p>
                        <NuxtLink to="/shop" @click="store.closeShopPopup()">Go to store</NuxtLink>
                    </div>
                </Transition>
            </div>
        </div>
        <Transition name="slide-fade" mode="default">
            <RemoveProductPopup v-if="store.isRemoveProductPopup" @click.stop />
        </Transition>
      </div>
</template>

<style scoped>
@import '/assets/global/shop-popup.css';
</style>

<script setup>
import { store } from '/store';
const basket = computed(() => store.isProductInShop)
const { t } = useI18n({ useScope: 'local' });

const totalCount = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.count, 0)
)

const totalPrice = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.price * item.count, 0) / 100
)

const addProduct = (obj) => {
    store.addProductInShop(obj)
}
const removeProduct = (obj) => {
    store.removeProductInShop(obj)
}
const removeFullProduct = (key) => {
    store.openRemoveProductPopup(key)
}
</script>

<i18n lang="yaml">
en:
  title: "CART"
  totalAmount: "total amount"
  withoutProduct: "You have no added products"
  withoutProductButton: "Go to cart"
nl:
  title: "CART"
  totalAmount: "total amount"
  withoutProduct: "Je hebt geen toegevoegde producten"
  withoutProductButton: "Ga naar cart"
</i18n>