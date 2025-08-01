<template>
    <div class="recommendation-slider custom-container">
        <h3>{{t('title')}}</h3>
        <swiper
          class="recommendation-slider-product"
          :id="`${filterName}Slider`"
          :slidesPerView="checkMob ? 2.4 : 4"
          :spaceBetween="checkMob ? 20 : 45"
          @swiper="onSwiper"
          :navigation="false"
          :pagination="{
            type: 'progressbar',
            }"
          :modules="[Pagination, Navigation]"
        >
         <SwiperSlide v-for="(item,index) in listSlider" :key="index">
              <ShopCardBlock
                  :name="item.title"
                  :price="String((item.price / 100).toFixed(2))"
                  :imageCard="item.image.url"
                  :link="`/shop/${item.id}`"
              />
          </SwiperSlide>
        </swiper>
    </div>
</template>

<style scoped>
@import '/assets/product/recommend-slider.css';
</style>

<style>
.recommendation-slider-product .swiper-pagination-progressbar {
    top: unset;
    bottom: 0;
    background: #e8132d4a;
}

.recommendation-slider-product .swiper-pagination-progressbar-fill {
    background: #E8132D;
}
</style>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Navigation} from 'swiper/modules';

const props = defineProps({
    filterId: {
        type: String,
        required: true,
    },
    filterName: {
        type: String,
        required: true,
    },
    keyProduct: {
        type: String,
        required: true,
    },
});

const { t } = useI18n({ useScope: 'local' });
const swiperRef = ref(null);
const checkMob = ref(true);
const urlCategoryProduct = `https://dev-backend-ingebrows.x-tribal.com/api/product/by-category/${props.filterId}`;
const allProduct = ref({})

try {
    const allProductData = await $fetch(urlCategoryProduct);
    allProduct.value = JSON.parse(JSON.stringify(allProductData));

  } catch (err) {
    console.error('Error while fetching category or product:', err);
  }


const listSlider = allProduct.value.filter(item => item.id != props.keyProduct)

const onSwiper = swiper => {
  swiperRef.value = swiper;
};
const updateCheckMob = () => {
  checkMob.value = document.documentElement.clientWidth < 766;
};
onBeforeMount(() => {
  updateCheckMob();
});

onMounted(()=>{
    window.addEventListener('resize', updateCheckMob);
    onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
  });
})
</script>

<i18n lang="yaml">
en:
  title: "YOU MAY ALSO LIKE:"
nl:
  title: "YOU MAY ALSO LIKE:"
</i18n>