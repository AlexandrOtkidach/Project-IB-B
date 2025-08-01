<template>
    <div class="relative slider-product-wrap"
    v-if="Object.keys(allProduct).length > 0">
        <swiper
          :simulateTouch="false"
          class="slider-product"
          :id="nameSlider"
          :slidesPerView="checkMob ? 2 : 4"
          :spaceBetween="checkMob ? 20 : 45"
          :loop="true"
          @swiper="onSwiper"
          :navigation="true"
          :modules="[Navigation]"
        >
          <SwiperSlide v-for="(item,index) in allProduct" :key="index">
              <ShopCardBlock
                  :name="item.title"
                  :price="String((item.price / 100).toFixed(2))"
                  :imageCard="item.image.url"
                  :link="`/shop/${item.id}`"
              />
          </SwiperSlide>
        </swiper>
        <div class="title-block" :class="`title-block-position-${titleBlockPosition}`">
            {{ nameSlider.toLocaleUpperCase() }}
            <div class="arrow-block">
                <div class="arrow-prev" @click="prevSlide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="14" viewBox="0 0 25 14" fill="none">
                        <path d="M25 7H1M1 7L6.88679 1M1 7L6.88679 13" stroke="#E8132D"/>
                    </svg>
                </div>
                <div class="arrow-next" @click="nextSlide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="14" viewBox="0 0 25 14" fill="none">
                        <path d="M-3.57628e-07 7H24M24 7L18.1132 1M24 7L18.1132 13" stroke="#E8132D"/>
                    </svg>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
@import '/assets/shop/slider-block.css';
</style>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation} from 'swiper/modules';

const props = defineProps({
    nameSlider: {
        type: String,
        required: true,
    },
    idCategory: {
        type: String,
        required: true,
    },
    titleBlockPosition: {
        type: Number,
        required: true,
    },
});
const urlProduct = `https://dev-backend-ingebrows.x-tribal.com/api/product/by-category/${props.idCategory}`;
const swiperRef = ref(null);
const checkMob = ref(true);
const allProduct = ref({})

function duplicateObjects(obj, times = 2) {
  if (typeof obj !== 'object' || obj === null) return {};

  const items = Object.values(obj); 
  let resultArray = [];

  for (let i = 0; i < times; i++) {
    resultArray = [...resultArray, ...items];
  }

  return Object.fromEntries(resultArray.map((item, index) => [index, item]));
}

try {
  const { data: productData } = await useAsyncData(`productData-${props.idCategory}`, () => $fetch(urlProduct));
      if (productData.value) {
        allProduct.value = JSON.parse(JSON.stringify(productData.value));

        const original = allProduct.value;
        const keys = Object.keys(original);
        let count = keys.length;
        while(count && count < 5){
          allProduct.value = duplicateObjects(allProduct.value);
          count = Object.keys(allProduct.value).length
        }
      }
} catch (err) {
  console.error('Error while fetching data:', err);
}

const prevSlide = () => {
    document.querySelector(`#${props.nameSlider} .swiper-button-prev`).click()
}
const nextSlide = () => {
    document.querySelector(`#${props.nameSlider} .swiper-button-next`).click()
}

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
    const arrows = document.querySelectorAll(`#${props.nameSlider} .swiper-button-prev,#${props.nameSlider} .swiper-button-next`)

    arrows.forEach(item => item.style.display = 'none')
    onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
  });
})
</script> 
