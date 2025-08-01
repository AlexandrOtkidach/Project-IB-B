<template>
  <div>
    <NuxtLayout>
      <section class="flex h-screen flex-col items-center justify-center">
        <img
          src="/error.webp"
          alt="error logo"
          class="mb-[25px] w-full min-w-[330px] max-w-[40%]"
        />
        <p
          class="font-figtree text-center text-[30px] uppercase leading-[1.2] text-[#e8132d] lg:text-[40px] xl:text-[50px] 2xl:text-[60px]"
        >
          yOU`RE LOST. pLEASE COME
          <NuxtLink to="/" class="underline">BACK</NuxtLink>
        </p>
      </section>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Page not found | IB&B',
});
</script>
