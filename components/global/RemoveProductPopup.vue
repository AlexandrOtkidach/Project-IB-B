<template>
  <div class="remove-product-popup" @click="store.closeRemoveProductPopup()">
    <div class="remove-product-content" @click.stop>
      <div class="remove-product-header">
        <h4>{{ t('title') }}</h4>
        <div
          class="close-product-popup"
          @click="store.closeRemoveProductPopup()"
        >
          <CloseIcon/>
        </div>
      </div>
      <div class="remove-header-content">
        <p>{{ t('text') }}</p>
        <div class="product-block">
          <div class="product-wrap">
            <img loading="lazy" :src="product.image.url" alt="product" />
          </div>
          <div class="product-info">
            <div class="product-title">{{ product.title }}</div>
            <div class="product-price">
              € {{ ((product.price * product.count) / 100).toFixed(2) }}
            </div>
          </div>
        </div>
      </div>
      <div class="bottom-buttons">
        <div class="cancel-button" @click="store.closeRemoveProductPopup()">
          {{ t('button') }}
        </div>
        <div class="delete-button" @click="removeProduct(product)">
          {{ t('button2') }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/global/remove-product-popup.css';
</style>

<script setup>
import CloseIcon from '../svg/CloseIcon.vue';
import { store } from '/store';

const { t } = useI18n({ useScope: 'local' });
const product = ref({});

watch(
  () => store.isRemoveProductPopupView,
  newVal => {
    product.value = newVal;
  },
  { immediate: true },
);

const removeProduct = product => {
  store.removeFullProduct(product.link);
  store.closeRemoveProductPopup();
};
</script>

<i18n lang="yaml">
en:
  title: 'To Delete'
  text: 'Are you sure you want to delete the item?'
  button: 'Cancel'
  button2: 'To Delete'
nl:
  title: 'Verwijderen'
  text: 'Weet je zeker dat je het item wilt verwijderen?'
  button: 'Annuleren'
  button2: 'Verwijderen'
</i18n>
