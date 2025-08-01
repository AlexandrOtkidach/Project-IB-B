import { reactive, toRaw } from 'vue'

export const store = reactive({
  isOpenShop:false,
  openShopPopup() {
    this.isOpenShop = true
  },
  closeShopPopup() {
    this.isOpenShop = false
  },
  isMobileNav:false,
  openMobileNav() {
    this.isMobileNav = true
  },
  closeMobileNav() {
    this.isMobileNav = false
  },
   isProductInShop: [],
  
  removeProductInBasket(){
    this.isProductInShop = []
    this.saveToLocalStorage()
  },

  hydrateFromLocalStorage() {
    if (process.client) {
      const saved = JSON.parse(localStorage.getItem('productsInShop') || '[]')
      this.isProductInShop = saved
    }
  },

  addProductInShop(obj) {
    const existing = this.isProductInShop.find(item => item.id === obj.id)
    if (existing) {
      existing.count += 1
    } else {
      const newObj = { ...obj, count: 1 }
      this.isProductInShop.push(newObj)
    }
    this.saveToLocalStorage()
  },

  removeProductInShop(obj) {
    const index = this.isProductInShop.findIndex(item => item.id === obj.id)
    if (index !== -1) {
      const product = this.isProductInShop[index]
      if (product.count > 1) {
        product.count -= 1
      } else {
        this.isProductInShop.splice(index, 1)
      }
    }
    this.saveToLocalStorage()
  },

  removeFullProduct(key){
    const index = this.isProductInShop.findIndex(item => item.link === key)
    this.isProductInShop.splice(index, 1)
    this.saveToLocalStorage()
  },

  saveToLocalStorage() {
    if (process.client) {
      const raw = toRaw(this.isProductInShop)
      localStorage.setItem('productsInShop', JSON.stringify(raw))
    }
  },
  isRemoveProductPopup: false,
  isRemoveProductPopupView:{},
  openRemoveProductPopup(e) {
    console.log(e)
    this.isRemoveProductPopupView = this.isProductInShop.find(item => item.id === e)
    this.isRemoveProductPopup = true;
  },
  closeRemoveProductPopup() {
    this.isRemoveProductPopup = false;
  },
})