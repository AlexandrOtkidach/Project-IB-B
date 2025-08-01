<template>
  <div class="contact-us-wrap custom-container">
    <div class="contact-us-title">
      <h2>{{ t('title') }}</h2>
      <p>
        {{ t('text') }}
      </p>
    </div>
    <div class="contact-us-block">
      <img
        src="/contact/contact-us-image.webp"
        alt="image"
        class="max-md:hidden"
      />
      <img
        src="/contact/contact-us-image-mob.webp"
        alt="image"
        class="md:hidden"
      />
      <form id="contactForm">
        <div class="row-input">
          <label for="nameInput">{{ t('name') }}</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
            name="nameInput"
            id="nameInput"
          />
        </div>
        <div class="row-input">
          <label for="telInput">{{ t('phone') }}</label>
          <input
            type="tel"
            placeholder="(___)___-___-__"
            required
            name="telInput"
            id="telInput"
          />
        </div>
        <div class="row-input">
          <label for="mailInput">{{ t('mail') }}</label>
          <input
            type="email"
            placeholder="Your mail"
            required
            name="mailInput"
            id="mailInput"
          />
        </div>
        <div class="row-input">
          <label for="massageInput">{{ t('message') }}</label>
          <input
            type="text"
            placeholder="Type your message here"
            required
            name="massageInput"
            id="massageInput"
          />
        </div>
        <button type="submit">{{ t('send') }}</button>
      </form>
    </div>
    <Transition name="slide-fade" mode="default">
      <div
        class="thanks-popup fixed inset-0 z-[1000] bg-[#FFEFEF] uppercase text-[#E8132D]"
        v-show="thanksPopup"
      >
        <h3
          class="whitespace-pre text-center text-[70px] lg:text-[100px] xl:text-[120px] 2xl:text-[150px]"
        >
          {{ t('thanksTitle') }}
        </h3>
        <p
          class="text-[16px] max-md:mt-[25px] lg:text-[20px] xl:text-[25px] 2xl:text-[30px]"
        >
          {{ t('thanksText') }}
        </p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
@import '/assets/global/contact-us-form.css';
</style>

<script setup>
const { t } = useI18n({ useScope: 'local' });

const requestObject = ref({});
const thanksPopup = ref(false);

function generateRandomKey(length = 12) {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const thanksFun = () => {
  thanksPopup.value = true;
  setTimeout(() => {
    thanksPopup.value = false;
  }, 2000);
};

onMounted(() => {
  const submitForm = document.querySelector('#contactForm');
  const inputsForm = document.querySelectorAll('#contactForm .row-input input');

  submitForm.addEventListener('submit', e => {
    e.preventDefault();
    e.stopPropagation();

    const randomKey = generateRandomKey();
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    const formatted = `${day}.${month}.${year} ${hours}:${minutes}`;
    inputsForm.forEach(item => {
      requestObject[item.id] = item.value;
    });

    requestObject.keyRequest = randomKey;
    requestObject.time = formatted;

    thanksFun();

    inputsForm.forEach(item => {
      item.value = '';
    });
  });
});
</script>

<i18n lang="yaml">
en:
  title: 'CONTACT US'
  text:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
    tempor incididunt ut labore et dolore magna aliqua.'
  name: 'Name'
  phone: 'PHONE'
  mail: 'MAIL'
  message: 'Your Message'
  send: 'SEND'
  thanksTitle: "Thank you for \nyour message"
  thanksText: 'Enjoy the powder'
nl:
  title: 'Are you ready to communicate with us?'
  name: 'Name'
  phone: 'PHONE'
  mail: 'MAIL'
  message: 'Your Message'
  send: 'SEND'
  thanksTitle: "Thank you for \nyour message"
  thanksText: 'Enjoy the powder'
</i18n>
