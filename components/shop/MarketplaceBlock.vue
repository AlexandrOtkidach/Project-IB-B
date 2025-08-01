<template>
  <div class="marketplace-block">
    <div class="marketplace-filter">
      <div class="category-block">
        <p>Category:</p>
        <div class="filter-category">
          <div class="value-category" @click="openCategory = !openCategory">
            {{activeFilter}}
          </div>
          <Transition name="slide-fade" mode="default">
            <div class="category-list" v-if="openCategory">
              <ul>
                  <li @click="(e) => {changeCategory(e)}" data-value="ALL">All</li>
                  <li @click="(e) => {changeCategory(e)}" :data-value="cat" v-for="(cat,index) in arrayCategoryBeck" :key="index">{{ cat }}</li>
              </ul>
            </div>
          </Transition>
        </div>
      </div>
      <div class="filter-by-block">
        <p>FILTER BY:</p>
        <div class="filter-by">
          <div class="value-filter-by">popularity</div>
        </div>
      </div>
    </div>
    <Transition name="slide-fade" mode="default">
      <div class="marketplace-content-slider custom-container" v-if="activeFilter === 'ALL'">
        <ShopSliderBlock v-for="(item,index) in arrayCategoryBeck" :key="index"
          :nameSlider=item
          :idCategory="String(category.find(itemCategory => itemCategory.name === item).id)"
          :titleBlockPosition=arrayTitle[index]
        />
      </div>
    </Transition>
    <Transition name="slide-fade" mode="default">
      <div class="marketplace-content-block custom-container" v-if="activeFilter !== 'ALL'">
        <ShopListBlock
          :filterName="activeFilter"
        /></div>
    </Transition>
  </div>
</template>

<style scoped>
@import '/assets/shop/marketplace.css';
</style>

<script setup>
const activeFilter = ref('ALL')
const url = 'https://dev-backend-ingebrows.x-tribal.com/api/category';
const category = ref(null)
const arrayCategoryBeck = ref([])

try {
  const { data } = await useAsyncData('mountainsData', () => $fetch(url));

  if (data?.value) {
    category.value = JSON.parse(JSON.stringify(data.value));
    category.value.forEach(item => arrayCategoryBeck.value.push(item.name))

  }
} catch (err) {
  console.error('Error while fetching data:', err);
}

const openCategory = ref(false)
const arrayTitle = [1,0,3,1,0,3,1,0,3]

const changeCategory = (e) => {
    const value = e.target.dataset.value
    activeFilter.value = value
    openCategory.value = false
    const target = document.querySelector('.marketplace-block');
    const offset = 70;

    const topPosition = target.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: topPosition - offset,
      behavior: 'smooth'
    });
}
</script>
