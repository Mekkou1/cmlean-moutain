<template>
  <section class="container py-5" v-if="product">
    <div class="row">
      <div class="col-md-6">
        <img :src="product.image" class="img-fluid rounded shadow" />
      </div>
      <div class="col-md-6">
        <h2 class="text-gradient">{{ product.name }}</h2>
        <p class="lead">{{ product.description }}</p>
        <h4 class="text-success">{{ product.price }} FCFA</h4>
        <button class="btn btn-outline-success" @click="addToCart(product)">Ajouter au panier</button>
      </div>
    </div>
  </section>
</template>

<script>
import Header from '../components/HeaderView.vue'
import Footer from '../components/FooterView.vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

export default {
  components: { Header, Footer },
  setup() {
    const route = useRoute()
    const productsStore = useProductsStore()
    const cartStore = useCartStore()
    const product = productsStore.getById(route.params.id)
    const addToCart = (p) => cartStore.add(p)
    return { product, addToCart }
  }
}
</script>

<style scoped>
.text-gradient {
  background: linear-gradient(to right, #ff8c00, #32cd32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
