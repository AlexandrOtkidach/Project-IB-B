<template>
    <div class="lang-switcher" ref="switcherRef">
        <div class="switcher-value" @click="openSwitcher = !openSwitcher">
            {{ locale.toString().toUpperCase() }}
        </div>
        <Transition name="slide-fade" mode="default">
            <div class="switcher-list" v-show="openSwitcher">
                <ul>
                    <li @click="updateLocale('nl')" :class="locale.toString() === 'nl' ? 'disabled-lang' : ''">NL</li>
                    <li @click="updateLocale('en')" :class="locale.toString() === 'en' ? 'disabled-lang' : ''">EN</li>
                </ul>
            </div> 
        </Transition>
    </div>
</template>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.4s linear;
}
.slide-fade-leave-active {
  transition: all 0.4s ease-in;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
}
.lang-switcher {
    position:relative;
    font-size: 18px;
    font-weight: 500;
}

.switcher-value {
    padding: 10px;
    cursor: pointer;
}

.switcher-list {
    position: absolute;
    top: 100%;
}

.switcher-list {
    padding: 5px;
}

.switcher-list {
    box-shadow: 0 0 4px 0px;
    background: #ffefef;
}

.switcher-list ul {
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.switcher-list li.disabled-lang{
    pointer-events: none;
    color: #ff7f7f;
}
.switcher-list li {
    padding: 5px;
    cursor: pointer;
    pointer-events: all;
}
@media(max-width:1640px){
    .lang-switcher{
        font-size: 16px;
    }
    header.header-white .switcher-list li{
        color: #e8132d;
    }
    header.header-white .switcher-list li.disabled-lang{
        pointer-events: none;
        color: #ff7f7f;
    }
}
</style>

<script setup>
const { locale, setLocale } = useI18n()
const openSwitcher = ref(false)
const switcherRef = ref(null)

function updateLocale(newLocale) {
  if(locale.value.toString() == newLocale){
    return
  }
  setLocale(newLocale);
  localStorage.setItem("locale", newLocale)
  location.reload()
  window.location.reload()
}

function handleClickOutside(event) {
  if (switcherRef.value && !switcherRef.value.contains(event.target)) {
    openSwitcher.value = false
  }
}
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>