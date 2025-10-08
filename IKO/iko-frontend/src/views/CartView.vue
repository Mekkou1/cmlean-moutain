<template>
  <section class="container py-5">
    <h2 class="text-gradient mb-4">Votre panier</h2>

    <div v-if="cart.items.length > 0">
      <CartItem
        v-for="item in cart.items"
        :key="item.id"
        :item="item"
        @remove="removeItem"
        @update-quantity="updateItemQuantity"
      />

      <div class="mt-4 d-flex justify-content-between align-items-center">
        <h4>Total : <span class="text-success">{{ cart.total }} FCFA</span></h4>
        <router-link to="/checkout" class="btn btn-success btn-lg">Commander</router-link>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <i class="bi bi-cart-x icon-futuristic"></i>
      <p class="lead">Votre panier est vide.</p>
      <router-link to="/products" class="btn btn-outline-success">Voir les produits</router-link>
    </div>
  </section>
</template>

<script>
import Header from '../components/HeaderView.vue'
import Footer from '../components/FooterView.vue'
import CartItem from '../components/CartItem.vue'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { onMounted } from 'vue'

export default {
  name: 'CartView',
  components: { Header, Footer, CartItem },
  setup() {
    const cart = useCartStore()
    const user = useUserStore()

    onMounted(() => {
      if (user.isAuthenticated) {
        cart.fetchCart(user.id)
      }
    })

    const removeItem = (itemId) => {
      cart.removeFromCart(itemId, user.id)
    }

    const updateItemQuantity = (itemId, quantity) => {
      cart.updateQuantity(itemId, user.id, quantity)
    }

    return { cart, removeItem, updateItemQuantity }
  }
}
</script>

<style scoped>
.text-gradient {
  background: linear-gradient(to right, #ff8c00, #32cd32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.icon-futuristic {
  font-size: 3rem;
  color: #ccc;
  margin-bottom: 1rem;
}
</style>
