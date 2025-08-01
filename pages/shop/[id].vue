<template>
    <div>
        <NuxtLayout>
            <ProductIntroBlock
                :obj="product"
            />
            <ProductBlockWhithTabs
                :rituals="product.ritualsBlock"
                :ingredients="product.ingredientsBlock"
                :howToUse="product.howToUseBlock"
            />
            <ProductRecomendSlider
                :filterId="String(product.categories[0].id)"
                :filterName="product.categories[0].name"
                :keyProduct="String(product.id)"
            />
            <WorkTogether/>
        </NuxtLayout>
    </div>
</template>

<script setup>
useSeoMeta({
  title: 'Product | IB&B',
  description:"We are IB & B, the creative minds behind IngeBrows and IngeBrow to Stay. With a sharp eye for detail and a passion for natural enhancement, we craft brow experiences that elevate your features — effortlessly. Rooted in precision, powered by individuality."
});

const route = useRoute();
const product = ref({})

const keyProduct = route.fullPath.replace('/shop/','')
const urlProduct = `https://dev-backend-ingebrows.x-tribal.com/api/product/${keyProduct}`

try {
  const { data } = await useAsyncData(`productPageData-${keyProduct}`, () => $fetch(urlProduct));

  if (data?.value) {
    product.value = JSON.parse(JSON.stringify(data.value));
  }
} catch (err) {
  console.error('Error while fetching data:', err);
}
</script>