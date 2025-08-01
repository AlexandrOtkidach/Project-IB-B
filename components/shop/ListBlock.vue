<template>
    <Transition name="slide-fade" mode="default">
        <div class="marketplace-list-blocks" v-if="animFun">
          <template class="list-cards" v-if="allProduct.length">
            <div class="marketplace-list-block" v-for="(item,index) in visibleCards" :key="index">
                <ShopCardBlock
                    :name="item.title"
                    :price="String((item.price / 100).toFixed(2))"
                    :imageCard="item.image.url"
                    :link="`/shop/${item.id}`"
                />
            </div>
            <button v-if="visibleCount < list.length" @click="showMore" class="learn-more-button">
              Learn more
            </button>
          </template>
          <template class="withoutList" v-else>
              <div class="not-found">
                Sorry, no products found
              </div>
          </template>
        </div>
    </Transition>
</template>

<style scoped>
@import '/assets/shop/list-block.css';
</style>

<script setup>
const props = defineProps({
  filterName: {
    type: String,
    required: true,
  },
});

const urlCategory = 'https://dev-backend-ingebrows.x-tribal.com/api/category';
const list = ref([]);
const animFun = ref(true)
const visibleCount = ref(8)
const idCategory = ref(null)
const allProduct = ref({})
const category = ref([])

const fetchCategory = async (filterName) => {
  try {
    const categoryData = await $fetch(urlCategory);
    category.value = categoryData;

    const found = category.value.find(item => item.name === filterName);
    if (found) {
      idCategory.value = found.id;
      const urlProduct = `https://dev-backend-ingebrows.x-tribal.com/api/product/by-category/${idCategory.value}`;

      const productData = await $fetch(urlProduct);
      allProduct.value = productData;
    }
  } catch (err) {
    console.error('Error while fetching category or product:', err);
  }
};

await fetchCategory(props.filterName);

watch(
  () => props.filterName,
  async (newVal) => {
    animFun.value = false;
    await fetchCategory(newVal);
    visibleCount.value = 8;
    setTimeout(() => {
      animFun.value = true;
    }, 400);
  }
);


const visibleCards = computed(() => Object.values(allProduct.value).slice(0, Object.values(allProduct.value).length))
const showMore = () => {
  visibleCount.value = Math.min(visibleCount.value + 8, Object.values(allProduct.value).length)
}
</script>
