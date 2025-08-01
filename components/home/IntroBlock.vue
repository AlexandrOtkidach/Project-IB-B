<template>
  <div class="intro-block-anim">
    <div class="intro-block">
      <h1 class="intro-title">{{ t('title') }}</h1>
      <p class="intro-text">{{ t('text') }}</p>
    </div>
    <div class="bg-wrap"></div>
    <div class="anim-block">
      <div class="anim-col col-1">
        <img src="/home/intro-image-1.webp" alt="image" />
        <img src="/home/intro-image-2.webp" alt="image" />
      </div>
      <div class="anim-col col-2">
        <img src="/home/intro-image-3.webp" alt="image" />
        <img src="/home/intro-image-4.webp" alt="image" />
      </div>
      <div class="anim-col col-3">
        <img src="/home/intro-image-5.webp" alt="image" />
        <img src="/home/intro-image-6.webp" alt="image" />
      </div>
      <div class="anim-col col-4">
        <img src="/home/intro-image-7.webp" alt="image" />
        <img src="/home/intro-image-8.webp" alt="image" />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '/assets/intro.css';
</style>

<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' });
const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp();
let cta: gsap.Context;
let gsapMatchMedia: gsap.MatchMedia;

onMounted(() => {
  cta = gsap.context(() => {
    const parentBlock = document.querySelector('.intro-block-anim');
    const wrapBlock = document.querySelector('.intro-block');
    const contentBlock = document.querySelector('.anim-block');
    const body = document.querySelector('body');
    const col1Block = document.querySelector('.col-1');
    const col2Block = document.querySelector('.col-2');
    const col3Block = document.querySelector('.col-3');
    const col4Block = document.querySelector('.col-4');

    if (!wrapBlock || !contentBlock) return;

    gsapMatchMedia = gsap.matchMedia();
    gsapMatchMedia.add(
      {
        isFullDesktop: '(min-width: 1640px)',
        isDesktop: '(max-width: 1639px) and (min-width: 1072px)',
        isTablet: '(max-width: 1071px) and (min-width: 769px)',
        isMobile: '(max-width: 768px)',
      },
      context => {
        const { isMobile } = context.conditions!;
        if (isMobile) {
          let timeline: GSAPTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: parentBlock,
              start: 'top top',
              end: `bottom top`,
              scrub: 0.5,
            },
          });
          gsap.set(contentBlock, { opacity: 0 });
          gsap.to(contentBlock, {
            scrollTrigger: {
              trigger: parentBlock,
              start: 'top top',
              end: `bottom top`,
              scrub: 0.5,
            },
            scale: 1.2,
            opacity: 1,
          });
        } else {
          let timeline: GSAPTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: wrapBlock,
              start: 'top top',
              end: `bottom+=100% top`,
              scrub: 0.5,
            },
          });

          gsap.set(contentBlock, {
            opacity: 0,
            scale: 1,
          });
          gsap.set(col1Block, {
            yPercent: 10,
          });
          gsap.set(col2Block, {
            yPercent: -5,
          });
          gsap.set(col3Block, {
            yPercent: 2,
          });
          gsap.set(col4Block, {
            yPercent: -2,
          });

          timeline
            .to(contentBlock, { opacity: 1 }, '25%')
            .to(contentBlock, { opacity: 0 }, '75%');

          gsap.from(contentBlock, {
            scrollTrigger: {
              trigger: body,
              start: 'top top',
              end: `bottom bottom`,
              scrub: 0.5,
            },
            scale: 1.2,
          });
          gsap.to(col1Block, {
            scrollTrigger: {
              trigger: wrapBlock,
              start: 'top top',
              end: `bottom+=100% top`,
              scrub: 0.5,
            },
            yPercent: -5,
          });
          gsap.to(col2Block, {
            scrollTrigger: {
              trigger: wrapBlock,
              start: 'top top',
              end: `bottom+=100% top`,
              scrub: 0.5,
            },
            yPercent: 0,
          });
          gsap.to(col3Block, {
            scrollTrigger: {
              trigger: wrapBlock,
              start: 'top top',
              end: `bottom+=100% top`,
              scrub: 0.5,
            },
            yPercent: -5,
          });
          gsap.to(col4Block, {
            scrollTrigger: {
              trigger: wrapBlock,
              start: 'top top',
              end: `bottom+=200% top`,
              scrub: 0.5,
            },
            yPercent: 0,
          });
        }
      },
    );
  });
  onUnmounted(() => {
    cta.revert();
  });
});
</script>


<i18n lang="yaml">
en:
  title: "IB&B"
  text: "Queens don't compete"
nl:
  title: "IB&B NL"
  text: "Queens don't compete"
</i18n>