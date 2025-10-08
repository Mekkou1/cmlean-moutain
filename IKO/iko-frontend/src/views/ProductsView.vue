<template>
  <section class="container py-5">
    <h2 class="text-gradient mb-4 text-center">Nos produits naturels</h2>

    <ProductFilter @filter="filterCategory" @search="updateSearch" @sort="updateSort" :clear-search="clearSearch" :clear-category="clearCategory" class="mb-4" />

    <div v-if="productsStore.loading" class="text-center py-5">
      <Loader />
    </div>

    <div v-else class="row g-5 justify-content-center">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @add-to-cart="addToCart"
        class="col-md-3 mb-4 mx-3"
      />
    </div>
  </section>
</template>

<script>
import Header from '../components/HeaderView.vue'
import Footer from '../components/FooterView.vue'
import ProductCard from '../components/ProductCard.vue'
import ProductFilter from '../components/ProductFilter.vue'
import Loader from '../components/Loader.vue'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { onMounted, ref, watch, computed } from 'vue'

export default {
  name: 'ProductsView',
  components: { Header, Footer, ProductCard, ProductFilter, Loader },

  setup() {
    const productsStore = useProductsStore()
    const cartStore = useCartStore()
    const userStore = useUserStore()

    const searchQuery = ref('')
    const clearSearch = ref(false)
    const clearCategory = ref(false)
    const sortBy = ref('')

    onMounted(() => {
      productsStore.fetchProducts()
    })

    const filterCategory = (cat) => {
      productsStore.filterByCategory(cat)
      searchQuery.value = ''
    }

    const updateSearch = (query) => {
      searchQuery.value = query
      if (query) {
        clearCategory.value = !clearCategory.value
      }
      filterProducts()
    }

    const updateSort = (sort) => {
      sortBy.value = sort
      filterProducts()
    }

    const filterProducts = () => {
      let filtered = productsStore.filtered

      if (searchQuery.value.trim() !== '') {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(p => p.name.toLowerCase().includes(query))
      }

      // Sort
      if (sortBy.value) {
        const [field, order] = sortBy.value.split('-')
        filtered = filtered.sort((a, b) => {
          let aVal = a[field]
          let bVal = b[field]
          if (field === 'price') {
            aVal = parseFloat(aVal)
            bVal = parseFloat(bVal)
          }
          if (order === 'asc') {
            return aVal > bVal ? 1 : -1
          } else {
            return aVal < bVal ? 1 : -1
          }
        })
      }

      productsStore.filtered = [...filtered]
    }

    watch(searchQuery, filterProducts)

    const addToCart = (product) => {
      if (!userStore.isAuthenticated) {
        alert('Veuillez vous connecter pour ajouter au panier.')
        return
      }
      cartStore.addToCart(userStore.id, product.id)
    }

    const filteredProducts = computed(() => productsStore.filtered)

    return {
      productsStore,
      filteredProducts,
      filterCategory,
      updateSearch,
      updateSort,
      searchQuery,
      clearSearch,
      clearCategory,
      addToCart
    }
  }
}
</script>

<style scoped>
.text-gradient {
  background: linear-gradient(to right, #32cd32, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
