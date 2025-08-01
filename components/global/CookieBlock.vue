
<template>
  <div v-if="isVisible" class="cookie-popup">
    <div class="cookie-popup-header"><img src="/cookie-icon.png" alt="image"> This website uses cookies</div>
    <p>We use cookies to make the website function properly, improve performance and serve targeted advertisements. Note that if you do not accept optional cookies, your experience may be disrupted. By continuing to use this site, you consent to the use of cookies as specified in your <a href="#">cookie preferences</a>. You can update your cookie preferences at any time. For more information please see our <a href="#">Privacy Policy.</a> </p>
    <p class="mob">We use cookies and similar technologies to help personalise content, tailor and measure ads, and provide a better experience. By clicking OK or turning an option on in Cookie Preferences, you agree to this, as outlined in our Cookie Policy.</p>
    <button @click="acceptCookies">Okey</button>
    <div class="bottom-block">
      <a href="#">Privacy Policy</a>
      <button @click="acceptCookies">OK</button>
    </div>
  </div>
</template>

<script setup>
const isVisible = ref(false)

// Проверяем, дал ли пользователь согласие
onMounted(() => {
  const consent = localStorage.getItem('cookie_consent')
  if (!consent) {
    isVisible.value = true
  }
})

// Функция для принятия cookies
const acceptCookies = () => {
  localStorage.setItem('cookie_consent', 'true')
  isVisible.value = false
}

// Функция для отказа от cookies
const declineCookies = () => {
  localStorage.setItem('cookie_consent', 'false')
  isVisible.value = false
}
</script>

<style scoped>
.cookie-popup {
    position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  color: #000;
  padding: 15px 20px;
  border-radius: 5px;
  gap: 10px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  width: 80%;
  z-index: 100;
}
.mob,
.bottom-block{
  display: none;
}
.cookie-popup p{
    font-size: 18px;
    padding-left: 70px;
}
.cookie-popup-header {
    display: flex;
    gap: 15px;
    align-items: center;
    font-size: 36px;
    color: #10182F;
    font-weight: 600;
}
.cookie-popup button {
    background: #10182F;
    color: #fff;
    border: none;
    padding: 10px 50px;
    cursor: pointer;
    border-radius: 8px;
    transition: all 0.4s;
    margin-left: auto;
}
.cookie-popup a {
    color: #0000ee;
    text-decoration: underline;
}
.cookie-popup button:hover {
  background: #192445;
}
@media(max-width:768px){
  .cookie-popup p:not(.mob){
    display: none;
  }
  .cookie-popup button{
    display: none;
  }
.mob,
.cookie-popup .bottom-block button{
  display: block;
}
.cookie-popup .bottom-block {
  display: flex;
}
.cookie-popup {
    width: calc(100% - 40px);
    padding: 20px 0 0;
}

.cookie-popup-header {
    width: 100%;
    flex-direction: column;
    text-align: center;
    font-size: 20px;
}

.cookie-popup-header img {
    width: 80px;
}

.cookie-popup p.mob {
    font-size: 10px;
    padding-left: 0;
    text-align: center;
}

.bottom-block {
    width: 100%;
}

.bottom-block>* {
    max-width: 50%;
    flex-basis: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
}

.cookie-popup .bottom-block button,
.cookie-popup .bottom-block a {
    border-radius: 0;
    padding: 20px;
}

.cookie-popup .bottom-block a {
    color: #10182F;
    border-top: 1px solid;
    text-decoration: none;
}
}
</style>