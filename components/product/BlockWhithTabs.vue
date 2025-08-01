<template>
    <div class="information-block custom-container">
        <div class="information-tabs">
            <div class="rituals" @click="changeTab(0)" :class="ritualsTab ? 'active' : ''">{{t('rituals')}}</div>
            <div class="ingredients" @click="changeTab(1)" :class="ingredientsTab ? 'active' : ''">{{t('ingredients')}}</div>
            <div class="use" @click="changeTab(2)" :class="howToUseTab ? 'active' : ''">{{t('howToUse')}}</div>
        </div>
        <Transition name="slide-fade" mode="default">
            <div class="rituals-block" v-if="ritualsTab">
                <p>{{ rituals.description || '' }}</p>
                <div class="rituals-first-block">
                    <div class="rituals-first-images">
                        <img :src="rituals.imageFirstBlock.url" alt="image" class="max-md:hidden">
                        <img :src="rituals.imageFirstBlockMob.url" alt="image" class="md:hidden">
                    </div>
                    <div class="rituals-first-content">
                        <h3>{{ rituals.titleFirstBlock }}</h3>
                        <p>{{ rituals.textFirstBlock }}</p>
                    </div>
                </div>
                 <div class="rituals-second-block">
                     <div class="rituals-second-content">
                         <h3>{{ rituals.titleSecondBlock }}</h3>
                         <p>{{ rituals.textSecondBlock }}</p>
                    </div>
                    <div class="rituals-second-images">
                        <img :src="rituals.imageSecondBlock.url" alt="image" class="max-md:hidden">
                        <img :src="rituals.imageSecondBlockMob.url" alt="image" class="md:hidden">
                    </div>
                </div>
            </div>
        </Transition>
        <Transition name="slide-fade" mode="default">
            <div class="ingredients-block" v-if="ingredientsTab">
                <p>{{ ingredients.description }}</p>
                <div class="ingredients-first-block">
                    <div class="ingredients-first-content">
                        <h3>{{ ingredients.titleFirstBlock }}</h3>
                        <p>{{ ingredients.textFirstBlock }}</p>
                    </div>
                    <div class="ingredients-first-images">
                        <img :src="ingredients.imageFirstBlock.url" alt="image" class="max-md:hidden">
                        <img :src="ingredients.imageFirstBlockMob.url" alt="image" class="md:hidden">
                    </div>
                </div>
                 <div class="ingredients-second-block">
                     <div class="ingredients-second-images">
                         <img :src="ingredients.imageSecondBlock.url" alt="image" class="max-md:hidden">
                         <img :src="ingredients.imageSecondBlockMob.url" alt="image" class="md:hidden">
                     </div>
                     <div class="ingredients-second-content">
                         <h3>{{ ingredients.titleSecondBlock }}</h3>
                         <p>{{ ingredients.textSecondBlock }}</p>
                    </div>
                </div>
            </div>
        </Transition>
        <Transition name="slide-fade" mode="default">
            <div class="how-to-use-block" v-if="howToUseTab">
                <p>{{ howToUse.description }}</p>
                <div class="how-to-use-first-block">
                    <div class="how-to-use-first-content">
                        <h3>{{ howToUse.titleFirstBlock }}</h3>
                        <p>{{ howToUse.textFirstBlock }}</p>
                    </div>
                    <div class="how-to-use-first-images">
                        <img :src="howToUse.imageFirstBlock.url" alt="image" class="max-md:hidden">
                        <img :src="howToUse.imageFirstBlockMob.url" alt="image" class="md:hidden">
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<style scoped>
@import '/assets/product/block-with-tabs.css';
</style>

<script setup>
const props = defineProps({
    rituals:{
        type:Object,
        required:true,
    },
    ingredients:{
        type:Object,
        required:true,
    },
    howToUse:{
        type:Object,
        required:true,
    },
})


const { t } = useI18n({ useScope: 'local' });
const ritualsTab = ref(true)
const ingredientsTab = ref(false)
const howToUseTab = ref(false)

const changeTab = (num) => {
    [ritualsTab,ingredientsTab,howToUseTab].forEach((item,index) => {
        item.value = false
        if(index == num){
            item.value = true
        }
    })
}
</script>

<i18n lang="yaml">
en:
  rituals: "THE RITUALS"
  ingredients: "INGREDIENTS"
  howToUse: "HOW TO USE"
nl:
  rituals: "THE RITUALS"
  ingredients: "INGREDIENTS"
  howToUse: "HOW TO USE"
</i18n>