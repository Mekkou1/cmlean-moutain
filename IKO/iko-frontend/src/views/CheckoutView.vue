<template>
  <section class="container py-5">
    <h2 class="text-gradient mb-4">Finaliser votre commande</h2>

    <div v-if="!user.isAuthenticated">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card p-4 shadow mb-4">
            <h4 class="text-center mb-3">Connexion requise</h4>
            <p class="text-center">Veuillez vous connecter ou créer un compte pour passer commande.</p>
          </div>

          <!-- Login Form -->
          <div class="card p-4 shadow mb-4">
            <h5 class="text-center mb-3">Se connecter</h5>
            <form @submit.prevent="handleLogin">
              <div class="mb-3">
                <input
                  v-model="loginCredentials.email"
                  type="email"
                  class="form-control"
                  placeholder="Email"
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                  required
                />
              </div>
              <div class="mb-3">
                <input
                  v-model="loginCredentials.password"
                  type="password"
                  class="form-control"
                  placeholder="Mot de passe"
                  autocomplete="current-password"
                  required
                />
              </div>
              <button type="submit" class="btn btn-success w-100" :disabled="user.loading">
                Se connecter
              </button>
            </form>
            <p v-if="user.error" class="text-danger mt-3">{{ user.error }}</p>
          </div>

          <!-- Register Form -->
          <div class="card p-4 shadow">
            <h5 class="text-center mb-3">Créer un compte</h5>
            <form @submit.prevent="handleRegister">
              <div class="mb-3">
                <input
                  v-model="registerData.name"
                  type="text"
                  class="form-control"
                  placeholder="Nom complet"
                  required
                />
              </div>
              <div class="mb-3">
                <input
                  v-model="registerData.email"
                  type="email"
                  class="form-control"
                  placeholder="Email"
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                  required
                />
              </div>
              <div class="mb-3">
                <input
                  v-model="registerData.password"
                  type="password"
                  class="form-control"
                  placeholder="Mot de passe"
                  autocomplete="current-password"
                  required
                />
              </div>
              <button type="submit" class="btn btn-success w-100" :disabled="user.loading">
                S'inscrire
              </button>
            </form>
            <p v-if="user.error" class="text-danger mt-3">{{ user.error }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <div v-if="!orderPlaced">
        <form class="row g-3" @submit.prevent="submitOrder">
          <div class="col-md-6">
            <input v-model="name" class="form-control" placeholder="Nom complet" required />
          </div>
          <div class="col-md-6">
            <input v-model="phone" class="form-control" placeholder="Téléphone" required />
          </div>
          <div class="col-12">
            <input v-model="address" class="form-control" placeholder="Adresse de livraison" required />
          </div>
          <div class="col-12 text-end">
            <button class="btn btn-success">Valider la commande</button>
          </div>
        </form>
      </div>

      <div v-else>
        <div class="card p-4 shadow">
          <h4 class="text-center mb-3">Paiement de la commande</h4>

          <!-- Détails des produits commandés -->
          <div class="mb-4">
            <h5>Détails de la commande</h5>
            <ul class="list-group mb-3">
              <li v-for="item in cart.items" :key="item.id" class="list-group-item d-flex justify-content-between align-items-center">
                {{ item.name }} (x{{ item.quantity }})
                <span>{{ Math.round(item.price * item.quantity) }} FCFA</span>
              </li>
            </ul>
            <p class="text-end fw-bold">Montant total: {{ totalAmountFCFA }} FCFA</p>
          </div>

          <form @submit.prevent="handlePaymentSubmit()">
            <div class="mb-3">
              <label for="paymentMethod" class="form-label">Méthode de paiement</label>
              <select v-model="paymentMethod" id="paymentMethod" class="form-select" required>
                <option disabled value="">Choisissez une méthode</option>
                <option value="orange" disabled>Orange Money - Bientôt disponible</option>
                <option value="mtn" disabled>MTN Mobile Money - Bientôt disponible</option>
                <option value="wave" disabled>Wave - Bientôt disponible</option>
                <option value="visa" disabled>Visa Card - Bientôt disponible</option>
                <option value="cod">Payer à la livraison</option>
              </select>
            </div>
            <button type="submit" class="btn btn-success w-100" :disabled="paymentLoading">
              {{ paymentMethod === 'cod' ? 'Valider la commande' : 'Payer maintenant' }}
            </button>
          </form>

          <div v-if="paymentResponse" class="mt-4">
            <h5>Statut du paiement: {{ paymentResponse.status }}</h5>
            <p>ID de paiement: {{ paymentResponse.paymentId }}</p>
            <button v-if="paymentMethod !== 'cod'" @click="checkPaymentStatus" class="btn btn-secondary">Vérifier le statut</button>
          </div>

          <div v-if="temporaryMessage" class="alert alert-success mt-4">
            {{ temporaryMessage }}
          </div>

          <div v-if="paymentError" class="alert alert-danger mt-4">
            {{ paymentError.message || 'Erreur lors du paiement.' }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import HeaderView from '../components/HeaderView.vue'
import FooterView from '../components/FooterView.vue'
import { useCartStore } from '../stores/cart'
import { useUserStore } from '../stores/user'
import { usePaymentStore } from '../stores/payment'
import api from '../services/api.js'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

export default {
  components: { HeaderView, FooterView },
  setup() {
    const cart = useCartStore()
    const user = useUserStore()
    const paymentStore = usePaymentStore()
    const name = ref(user.name || '')
    const phone = ref(user.phone || '')
    const address = ref(user.address || '')
    const loginCredentials = ref({ email: '', password: '' })
    const registerData = ref({ name: '', email: '', password: '' })
    const orderPlaced = ref(false)
    const orderId = ref(null)
    const paymentMethod = ref('')
    const paymentResponse = ref(null)
    const paymentError = ref(null)
    const paymentLoading = ref(false)
    const paymentMethods = ref([])
    const router = useRouter()
    const temporaryMessage = ref('')

    const totalAmount = computed(() => {
      return cart.items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)
    })

    const totalAmountFCFA = computed(() => {
      return Math.round(cart.items.reduce((total, item) => total + item.price * item.quantity, 0))
    })

    const handleLogin = async () => {
      try {
        await user.login(loginCredentials.value)
        if (user.isAuthenticated) {
          loginCredentials.value = { email: '', password: '' }
        }
      } catch (error) {
        // Error handled in store
      }
    }

    const handleRegister = async () => {
      try {
        await user.register(registerData.value)
        if (!user.error) {
          registerData.value = { name: '', email: '', password: '' }
        }
      } catch (error) {
        // Error handled in store
      }
    }

    const submitOrder = async () => {
      if (!user.isAuthenticated) {
        alert('Veuillez vous connecter pour passer commande.')
        return
      }
      // Compare entered name with logged in user name
      if (name.value !== user.name) {
        alert('Le nom renseigné ne correspond pas à l\'utilisateur connecté.')
        return
      }

      const orderData = {
        userId: user.id,
        items: cart.items.map(item => ({
          product_id: item.product_id || item.id,
          quantity: item.quantity,
          price: item.price
        })),
        name: name.value,
        phone: phone.value,
        address: address.value
      }

      try {
        const response = await api.post('/orders', orderData)
        orderId.value = response.data.orderId
        orderPlaced.value = true
        // If payment method is pay on delivery, save payment info and show confirmation
        if (paymentMethod.value === 'cod') {
          // Save payment info for COD
          await api.post('/payments', {
            order_id: orderId.value,
            payment_method: 'cod',
            amount: totalAmountFCFA.value,
            status: 'pending',
            gateway: 'cod',
            transaction_id: null,
            reference: null,
            transaction_details: null
          })
          cart.clear()
          paymentResponse.value = { status: 'Commande prise en compte - Paiement à la livraison', paymentId: null }
          // Reset order and payment state after confirmation
          orderPlaced.value = false
          orderId.value = null
          paymentMethod.value = ''
          name.value = ''
          phone.value = ''
          address.value = ''
        }
        // Otherwise, wait for payment initiation
      } catch (error) {
        if (error.response && error.response.data && error.response.data.error) {
          alert('Erreur lors de la commande: ' + error.response.data.error)
        } else {
          alert('Erreur lors de la commande: ' + (error.message || 'Erreur inconnue'))
        }
      }
    }

    const initiatePayment = async () => {
      if (paymentMethod.value === 'cod') {
        // No payment initiation needed for pay on delivery
        return
      }
      paymentError.value = null
      paymentResponse.value = null
      paymentLoading.value = true
      try {
        const response = await paymentStore.initiatePayment(orderId.value, paymentMethod.value, parseFloat(totalAmount.value))
        paymentResponse.value = response
        cart.clear() // Clear cart after successful payment initiation
      } catch (err) {
        paymentError.value = err
      } finally {
        paymentLoading.value = false
      }
    }

    const handlePaymentSubmit = async () => {
      if (paymentMethod.value === 'cod') {
        temporaryMessage.value = 'Commande prise en compte - Paiement à la livraison'
        setTimeout(() => {
          cart.clear()
          router.push('/products')
        }, 2000)
      } else {
        alert('Bientôt disponible')
      }
    }

    const checkPaymentStatus = async () => {
      if (!paymentResponse.value) return
      try {
        const status = await paymentStore.getPaymentStatus(paymentResponse.value.paymentId)
        paymentResponse.value.status = status.status
      } catch (err) {
        paymentError.value = err
      }
    }

    return {
      cart,
      user,
      name,
      phone,
      address,
      loginCredentials,
      registerData,
      orderPlaced,
      totalAmount,
      totalAmountFCFA,
      paymentMethod,
      paymentResponse,
      paymentError,
      paymentLoading,
      temporaryMessage,
      handleLogin,
      handleRegister,
      submitOrder,
      initiatePayment,
      handlePaymentSubmit,
      checkPaymentStatus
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
