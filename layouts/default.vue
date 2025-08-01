<template>
    <div class='page-content'>
        <Header/>
        <MobileNavBlock/> 
        <slot />
    </div>
</template>

<script setup>
import Lenis from '@studio-freight/lenis';
import { store } from '/store';

const checkMob = ref(true);
const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp();

let scrollShop = false;
let scrollShopPopup = null;
let bodyHidden = false

const updateCheckMob = () => {
  checkMob.value = document.documentElement.clientWidth < 766;
};
onBeforeMount(() => {
  updateCheckMob();
});
let lenisGlobal;

onMounted(()=>{
    window.addEventListener('resize', updateCheckMob);
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    const body = document.querySelector('body');

    if(!checkMob.value){

        lenisGlobal = new Lenis({
        smoothWheel: true,
        duration: 0.7,
        wheelMultiplier: 1.2,
        touchMultiplier: 1,
        lagSmoothing: 0,
        easing: x => {
            return Math.sin((x * Math.PI) / 2);
        },
        });
        lenisGlobal.animatedScroll = 0;
        lenisGlobal.on('scroll', ScrollTrigger.update);

        gsap.ticker.add(time => {
        lenisGlobal.raf(time * 1000);
        });
    
    } else {
        if(lenisGlobal){
            lenisGlobal.stop();
        }
    }

    const observ = new MutationObserver((mutationsList, observer) => {
        const checkBlock = document.querySelector('.header-change-color')
        const header = document.querySelector('header.header');
        if(checkBlock){
            if (!header.classList.contains('header-white')) {
                header.classList.add('header-white');
            }
        } else {
            if (header.classList.contains('header-white')) {
                header.classList.remove('header-white');
            }
        }
        if(store.isOpenShop){
            if(lenisGlobal){
                lenisGlobal.stop();
            }
        }else{
            if(lenisGlobal){
                lenisGlobal.start();
            }
        }

        if(!checkMob.value){
            if (store.isOpenShop && !scrollShop) {
                if (lenisGlobal) {
                    const contentShop = document.querySelector(
                        '.shop-body',
                    );
                    lenisGlobal.stop();
                    scrollShopPopup = new Lenis({
                    wrapper: contentShop,
                    smoothWheel: true,
                    duration: 0.7,
                    wheelMultiplier: 1.2,
                    touchMultiplier: 1,
                    lagSmoothing: 0,
                    easing: x => {
                    return Math.sin((x * Math.PI) / 2);
                    },
                });
                scrollShopPopup.animatedScroll = 0;
                scrollShopPopup.on('scroll', ScrollTrigger.update);

                gsap.ticker.add(time => {
                    scrollShopPopup.raf(time * 1000);
                });
                
                }
                scrollShop = true;
            } else if (!store.isOpenShop && scrollShop) {
                if (lenisGlobal) {
                    scrollShopPopup.destroy();
                    lenisGlobal.start();
                }
                scrollShop = false;
            }
        }
        if(checkMob && store.isOpenShop && !bodyHidden){
            body.style.overflow = 'hidden'
                bodyHidden = true
        } else if(checkMob && !store.isOpenShop && bodyHidden) {
            body.style.overflow = ''
        bodyHidden = false
        }
    })
    observ.observe(body, { childList: true, subtree: true, attributes: true });

    onUnmounted(() => {
        window.removeEventListener('resize', updateCheckMob);
    });
})
</script>