<template>
  <div class="request-block custom-container">
    <div class="form-blocks">
      <h2 class="form-blocks-title">{{t('title')}}</h2>
      <div class="tabs-block">
        <div class="tab-form" :class="formPage === 1 ? 'active' : ''">
          1. {{t('personalInformation')}}
        </div>
        <div class="tab-form" :class="formPage === 2 ? 'active' : ''">
          2. {{t('deliveryInformation')}}
        </div>
      </div>
      <Transition name="slide-fade" mode="default">
        <div class="first-form" v-show="formPage === 1">
          <form class="inputs-block">
            <div class="row-label">
              <label for="firstNameInput">
                {{t('firstName')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your first name"
                required
                id="firstNameInput"
                name="firstNameInput"
                v-model="billingAddress.givenName"
              />
            </div><div class="row-label">
              <label for="lastNameInput">{{t('lastName')}}</label>
              <input
                type="text"
                placeholder="Enter your last name"
                id="lastNameInput"
                name="lastNameInput"
                v-model="billingAddress.familyName"
              />
            </div>
            <div class="row-label">
              <label for="emailInput">
                {{t('email')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="email"
                placeholder="Your e-mail"
                required
                id="emailInput"
                name="emailInput"
                v-model="billingAddress.email"
              />
            </div>
            <div class="row-label">
              <label for="phoneInput">
                {{t('phone')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="tel"
                placeholder="(___)___-___-__"
                required
                id="phoneInput"
                name="phoneInput"
                v-model="billingAddress.phone"
              />
            </div>
            <div class="row-label">
              <label for="addressInputCity">
                {{t('billingCity')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="text"
                placeholder="Your city"
                required
                id="addressInputCity"
                name="addressInputCity"
                v-model="billingAddress.city"
              />
            </div>
            <div class="row-label">
              <label for="addressInput">
                {{t('billingAddress')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="text"
                placeholder="Your street address and house number"
                required
                id="addressInput"
                name="addressInput"
                v-model="billingAddress.streetAndNumber"
              />
            </div>
            <div class="row-label">
              <label for="addressInputPostal">
                {{t('billingPostal')}}
                <span class="text-red">*</span>
              </label>
              <input
                type="text"
                placeholder="Your postal code"
                required
                id="addressInputPostal"
                name="addressInputPostal"
                v-model="billingAddress.postalCode"
              />
            </div>
            <div class="flex w-full items-center justify-end">
              <button type="submit" class="next-form-button">{{t('next')}}</button>
            </div>
          </form>
        </div>
      </Transition>
      <Transition name="slide-fade" mode="default">
        <div class="second-form" v-show="formPage === 2">
          <form class="inputs-block">
            <div class="row-label">
              <label for="cityInput">{{t('deliveryCity')}}</label>
              <input
                type="text"
                placeholder="Your city"
                required
                id="cityInput"
                name="cityInput"
                v-model="shippingAddress.city"
              />
            </div>
            <div class="row-label">
              <label for="deliveryStreetInput">{{t('deliveryAddress')}}</label>
              <input
                type="text"
                placeholder="Delivery street address and house number"
                required
                id="deliveryStreetInput"
                name="deliveryStreetInput"
                v-model="shippingAddress.streetAndNumber"
              />
            </div>
            <div class="row-label">
              <label for="deliveryPostalInput">{{t('deliveryPostal')}}</label>
              <input
                type="text"
                placeholder="Delivery street postal code"
                required
                id="deliveryPostalInput"
                name="deliveryPostalInput"
                v-model="shippingAddress.postal"
              />
            </div>
            <div class="row-label">
              <label for="timeInput">{{t('deliveryTime')}}</label>
              <input
                placeholder="Starting from tomorrow"
                required
                id="timeInput"
                name="timeInput"
                type="date"
                :min="minDatetime"
                v-model="dueDate"
              />
            </div>
            <div class="row-label">
              <label for="deliveryAddressExtraInput">{{t('deliveryAdditional')}}</label>
              <input
                type="text"
                placeholder="Delivery address additional information"
                id="deliveryAddressExtraInput"
                name="deliveryAddressExtraInput"
                v-model="shippingAddress.streetAdditional"
              />
            </div>
            <div class="row-label">
              <label for="paymentInput">{{t('paymentOptions')}}</label>
              <select
                id="paymentInput"
                name="paymentInput"
                v-model="paymentMethod"
                required
              >
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
              </select>
            </div>
            <div class="flex w-full items-center justify-between">
              <div class="back-button" @click="formPage = 1">{{t('back')}}</div>
              <button
                type="submit"
                class="next-form-button"
              >
                {{t('placeAnOrder')}}
              </button>
            </div>
          </form>
        </div>
      </Transition>
      <Transition name="slide-fade" mode="default">
        <div class="thanks-for-request" v-if="route.query.successful === 'true'">
          <h3>{{t('thanksTitle')}}</h3>
          <img src="/thanks-for-request.webp" alt="image" />
        </div>
      </Transition>
    </div>
    <div class="basket-block">
      <div class="basket-block-header">
        <p>{{t('yourOrder')}}</p>
        <p>€ {{ totalPrice.toFixed(2) }}</p>
      </div>
      <div class="basket-block-body">
        <div class="row-product" v-for="(item, index) in basket" :key="index">
          <div class="image-product">
            <img :src="item.image.url" alt="image product" />
          </div>
          <div class="info-product">
            <p class="title-product">{{ item.title }}</p>
            <p class="volume-product">{{ item.volume }}</p>
            <div class="price-product">€ {{ (item.price/100).toFixed(2) }}</div>
            <div class="count-product">
              <div
                class="change-count remove-count-product"
                @click="removeProduct(item)"
              >
                -
              </div>
              {{ item.count }}
              <div
                class="change-count add-count-product"
                @click="addProduct(item)"
              >
                +
              </div>
            </div>
          </div>
          <div class="remove-product" @click="removeFullProduct(item.id)">
            <img src="/basket-icon.webp" alt="basket image" />
          </div>
        </div>
      </div>
      <div class="price-block">
        <div class="row-price">
          <p>{{t('summary')}}</p>
          <p>€ {{ totalPrice.toFixed(2) }}</p>
        </div>
        <div class="row-price">
          <p>{{t('delivery')}}</p>
          <p>€{{ delivery.toFixed(2) }}</p>
        </div>
        <div class="full-price">
          <p>{{t('total')}}</p>
          <p>€ {{ (totalPrice + delivery).toFixed(2) }}</p> 
        </div>
      </div>
    </div>
    <Transition name="slide-fade" mode="default">
      <RemoveProductPopup v-if="store.isRemoveProductPopup" @click.stop />
    </Transition>
  </div>
</template>

<style scoped>
@import '/assets/request/form-block.css';
</style>

<script setup>
import { store } from '/store';
const { t } = useI18n({ useScope: 'local' });

const router = useRouter();
const route = useRoute();
const basket = computed(() => store.isProductInShop);
const billingAddress = ref({
  country: 'NL',
});
const shippingAddress = ref({
  country: 'NL',
});
const dueDate = ref('');
const paymentMethod = ref('Card')

const tomorrow = computed(() => {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return date.toISOString().split('T')[0]
})

const minDatetime = computed(() => `${tomorrow.value}T09:00`)

const formPage = ref(1);

const delivery = 0;

if(route.query.successful){
    store.removeFullProduct()
  }
if (Object.keys(basket.value).length === 0 && formPage.value != 3 && !route.query.successful) {
    router.push({ path: `/` });
}

const totalPrice = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.price * item.count, 0) / 100,
);

const totalCount = computed(() =>
  store.isProductInShop.reduce((sum, item) => sum + item.count, 0)
)

watch(totalCount, (newCount) => {
  if (newCount === 0) {
    navigateTo('/')
  }
})

const addProduct = obj => {
  store.addProductInShop(obj);
};
const removeProduct = obj => {
  store.removeProductInShop(obj);
  if (Object.keys(basket.value).length === 0 && formPage.value != 3) {
    router.push({ path: `/` });
  }
};

const removeFullProduct = key => {
  store.openRemoveProductPopup(key);
};

const fetchPaymentURL = async (basketObject) => {
  const premadePaymentObject = {
    description: 'Order payment from IB&B',
    amount: {
      value: (totalPrice.value + delivery).toFixed(2),
      currency: 'EUR',
    },
    dueDate: dueDate.value,
    billingAddress: billingAddress.value,
    shippingAddress: shippingAddress.valuem,
    redirectUrl: `https://${useRequestURL().host}${route.fullPath}?successful=true`,
    webhookUrl: 'https://example.org/webhook',
    lines: basketObject.basket.map(item => ({
      type: 'physical',
      description: item.title,
      productUrl: `https://${useRequestURL().host}/shop/${item.id}`,
      imageUrl: item.image.url,
      quantity: item.count,
      vatRate: '0.00',
      unitPrice: {
        currency: 'EUR',
        value: (item.price / 100).toFixed(2),
      },
      totalAmount: {
        currency: 'EUR',
        value: ((item.price * item.count) / 100).toFixed(2),
      },
      discountAmount: {
        currency: 'EUR',
        value: '0.00',
      },
      vatAmount: {
        currency: 'EUR',
        value: '0.00',
      },
    })),
  }
  const { data } = await useFetch('/api/mollie/create-payment', {
    method: 'POST',
    body: premadePaymentObject,
  });
  navigateTo(data.value, { external: true });
}

const createOrderPayment = async (basketObject) => {
  const newPayment = {
    "billingInfo": {
      "city": basketObject.info.addressInputCity,
      "country": "NL",
      "email": basketObject.info.emailInput,
      "firstName": basketObject.info.firstNameInput,
      "lastName": basketObject.info.lastNameInput,
      "phoneNumber": basketObject.info.phoneInput,
      "postalCode": basketObject.info.addressInputPostal,
      "streetName": basketObject.info.addressInput,
    },
    "deliveryInfo": {
      "addressType": "RESIDENTIAL",
      "city": basketObject.info.cityInput,
      "email": basketObject.info.emailInput,
      "endDeliveryWindow": (new Date(basketObject.info.timeInput)).getTime(),
      "firstName": basketObject.info.firstNameInput,
      "lastName": basketObject.info.lastNameInput,
      "phoneNumber": basketObject.info.phoneInput,
      "postalCode": basketObject.info.deliveryPostalInput,
      "saveNewAddress": false,
      "specialInstructions": basketObject.info.deliveryAddressExtraInput,
      "startDeliveryWindow": (new Date(basketObject.info.timeInput)).getTime(),
      "streetName": basketObject.info.deliveryStreetInput,
    },
    "multiDestination": false,
    "orderCreateType": "WEB",
    "orderProducts": basketObject.basket.map(item => {
      return {"productId" : item.id, "quantity": item.count, "customizations": []}
    }),
    "orderType": "DELIVERY",
    // "promoCode": "string",
    "unauthorizedOrderUserInfo": {
      "name": basketObject.info.firstNameInput,
      "phone": basketObject.info.phoneInput,
      "surName": basketObject.info.lastNameInput,
      "userEmail": basketObject.info.emailInput,
    }
  }
  const { data } = await useFetch('https://dev-backend-ingebrows.x-tribal.com/api/order/create-order', {
    method: 'POST',
    body: newPayment,
  });
}

onMounted(() => {
  const formSubmit = document.querySelectorAll(
    '.first-form form,.second-form form',
  );

  formSubmit.forEach((form,index) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      formPage.value = index + 2;
      if (index === 1) {
        const inputs = document.querySelectorAll(
          '.first-form form input,.second-form form input'
        );
        const createObject = {};
        createObject.basket = JSON.parse(JSON.stringify(basket.value));
        createObject.info = {};
        inputs.forEach(item => {
          createObject.info[item.id] = item.value
        })

        await createOrderPayment(createObject)

        if(paymentMethod.value === 'Card'){
          fetchPaymentURL(createObject)
        } else {
         navigateTo(`${route.fullPath}?successful=true`)
         store.removeFullProduct()
        }
      }
    });
  })
});
</script>

<i18n lang="yaml">
en:
  title: "Place an order"
  personalInformation: "Personal information"
  deliveryInformation: "Delivery information"
  email: "Email"
  phone: "phone"
  firstName: "Given name"
  lastName: "Family name"
  billingCity: "Billing city"
  billingAddress: "Billing street and house №"
  billingPostal: "Billing postal code"
  next: "Next"
  deliveryCity: "Delivery city"
  deliveryAddress: "Delivery street and house №"
  deliveryAdditional: "Delivery address line 2"
  deliveryPostal: "Delivery postal code"
  deliveryTime: "Deliver due date"
  paymentOptions: "Payment options"
  back: "back"
  placeAnOrder: "Place an order"
  thanksTitle: "Your order has been paid!!!"
  yourOrder: "Your order"
  summary: "Summary"
  delivery: "delivery"
  total: "Total"
nl:
  title: "Place an order"
  personalInformation: "Personal information"
  deliveryInformation: "Delivery information"
  email: "Email"
  phone: "phone"
  firstName: "Given name"
  lastName: "Family name"
  billingCity: "Billing city"
  billingAddress: "Billing street and house №"
  billingPostal: "Billing postal code"
  next: "Next"
  deliveryCity: "Delivery city"
  deliveryAddress: "Delivery street and house №"
  deliveryAdditional: "Delivery address line 2"
  deliveryPostal: "Delivery postal code"
  deliveryTime: "Deliver due date"
  paymentOptions: "Payment options"
  back: "back"
  placeAnOrder: "Place an order"
  thanksTitle: "Your order has been paid!!!"
  yourOrder: "Your order"
  summary: "Summary"
  delivery: "delivery"
  total: "Total"
</i18n>