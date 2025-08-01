<template>
  <div>
    <NuxtPage/>
    <CookieBlock/>
  </div>
</template>

<script setup>
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';
import 'swiper/css/effect-fade';
import 'swiper/css/thumbs';

import { store } from '~/store'

const { locale, setLocale } = useI18n()
useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
  }
}))

const updateLocaleFromStorage = () => {
  const i18nLocale = localStorage.getItem("locale") || locale.value;
  setLocale(i18nLocale);
  localStorage.setItem("locale", i18nLocale);
  window.ckySettings = {
    documentLang: i18nLocale,
  };
}

onMounted(() => {
  store.hydrateFromLocalStorage()
  updateLocaleFromStorage()
})
</script>