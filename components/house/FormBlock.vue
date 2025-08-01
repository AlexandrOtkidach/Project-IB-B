<template>
  <div class="form-block-wrap custom-container">
    <div class="form-block">
      <h3>{{t('title')}}</h3>
      <form id="communicateForm">
        <div class="row-input">
          <label for="nameInput">{{t('name')}}</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
            name="nameInput"
            id="nameInput"
          />
        </div>
        <div class="row-input">
          <label for="telInput">{{t('phone')}}</label>
          <input
            type="tel"
            placeholder="(___)___-___-__"
            required
            name="telInput"
            id="telInput"
          />
        </div>
        <div class="row-input">
          <label for="mailInput">{{t('mail')}}</label>
          <input
            type="email"
            placeholder="Your mail"
            required
            name="mailInput"
            id="mailInput"
          />
        </div>
        <div class="row-input">
          <label for="massageInput">{{t('message')}}</label>
          <input
            type="text"
            placeholder="Type your message here"
            required
            name="massageInput"
            id="massageInput"
          />
        </div>
        <button type="submit">{{t('send')}}</button>
      </form>
    </div>
    <Transition name="slide-fade" mode="default" v-show="thanksPopup">
      <div
        class="thanks-popup fixed inset-0 z-[1000] bg-[#FFEFEF] uppercase text-[#E8132D]"
      >
        <h3
          class="text-center text-[70px] lg:text-[100px] xl:text-[120px] 2xl:text-[150px] whitespace-pre"
        >
          {{t('thanksTitle')}}
        </h3>
        <p
          class="text-[16px] max-md:mt-[25px] lg:text-[20px] xl:text-[25px] 2xl:text-[30px]"
        >
          {{t('thanksText')}}
        </p>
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
.thanks-popup {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.form-block-wrap {
  background: #e8132d;
  color: #ffefef;
}

.form-block {
  display: flex;
  align-items: center;
  height: 100%;
  min-height: 100vh;
  justify-content: center;
  max-width: 1640px;
  margin: auto;
  gap: 60px;
}

.form-block > * {
  max-width: 50%;
  width: 100%;
}

.form-block h3 {
  font-size: 130px;
  text-transform: uppercase;
  max-width: 729px;
  line-height: 1.2;
}

.row-input {
  display: flex;
  flex-direction: column;
  margin-bottom: 45px;
}

.row-input input {
  background: #e8132d;
  color: #ffffff;
  border-width: 0 0 1px 0;
  border-color: #fff;
  font-size: 30px;
  font-weight: 400;
}
.row-input input::placeholder {
  color: #ff7f7f;
}

.row-input label {
  color: #fff;
  text-transform: uppercase;
  margin-bottom: 10px;
  font-size: 30px;
  font-weight: 500;
}

#communicateForm button {
  padding: 12px 32px;
  background: #fff;
  color: #e8132d;
  font-size: 25px;
  font-weight: 600;
  margin-top: 70px;
}

.row-input input:focus {
  --tw-ring-color: #fff;
  --tw-ring-shadow: none;
  border-color: #fff;
}
@media (max-width: 1640px) {
  .form-block h3 {
    font-size: 100px;
    max-width: 550px;
  }

  .row-input label {
    font-size: 25px;
    line-height: 1.2;
  }

  .row-input input {
    font-size: 25px;
  }

  .row-input {
    margin-bottom: 35px;
  }

  #communicateForm button {
    font-size: 22px;
    padding: 10px 28px;
    margin-top: 35px;
  }

  .form-block {
    gap: 30px;
  }
}
@media (max-width: 1240px) {
  .form-block h3 {
    font-size: 75px;
    max-width: 415px;
  }

  .row-input input {
    font-size: 20px;
  }

  .row-input label {
    font-size: 20px;
    margin-bottom: 5px;
  }

  #communicateForm button {
    font-size: 18px;
    margin-top: 20px;
  }
}
@media (max-width: 768px) {
  .form-block {
    flex-direction: column;
    padding: 100px 0 40px;
  }

  .form-block h3 {
    font-size: 70px;
    word-wrap: break-word;
    text-align: center;
    max-width: 315px;
  }

  #communicateForm {
    max-width: 100%;
  }

  .row-input label {
    font-size: 24px;
  }

  #communicateForm button {
    font-size: 16px;
  }
}
</style>

<script setup>
const { t } = useI18n({ useScope: 'local' });

const checkMob = ref(true);
const thanksPopup = ref(false);
const requestObject = ref({});
const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp();
let cta;

const updateCheckMob = () => {
  checkMob.value = document.documentElement.clientWidth < 766;
};

const thanksFun = () => {
  thanksPopup.value = true;
  setTimeout(() => {
    thanksPopup.value = false;
  }, 2000);
};

function generateRandomKey(length = 12) {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

onBeforeMount(() => {
  updateCheckMob();
});

onMounted(() => {
  window.addEventListener('resize', updateCheckMob);

  const submitForm = document.querySelector('#communicateForm');
  const inputsForm = document.querySelectorAll(
    '#communicateForm .row-input input',
  );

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

    console.log(requestObject);

    thanksFun();

    inputsForm.forEach(item => {
      item.value = '';
    });
  });

  setTimeout(() => {
    cta = gsap.context(() => {
      const contentBlock = document.querySelector('.form-block-wrap');

      gsap.from(contentBlock, {
        scrollTrigger: {
          trigger: contentBlock,
          start: checkMob.value ? 'top-=40 top' : 'top-=90 top',
          end: checkMob.value ? 'bottom-=40 top' : `bottom-=90 top`,
          toggleClass: 'header-change-color',
        },
      });
    });
  }, 50);
  onUnmounted(() => {
    window.removeEventListener('resize', updateCheckMob);
    cta.revert();
  });
});
</script>

<i18n lang="yaml">
en:
  title: "Are you ready to communicate with us?"
  name: "Name"
  phone: "PHONE"
  mail: "MAIL"
  message: "Your Message"
  send: "SEND"
  thanksTitle: "Thank you for \nyour message"
  thanksText: "Enjoy the powder"
nl:
  title: "Are you ready to communicate with us?"
  name: "Name"
  phone: "PHONE"
  mail: "MAIL"
  message: "Your Message"
  send: "SEND"
  thanksTitle: "Thank you for \nyour message"
  thanksText: "Enjoy the powder"
</i18n>