<template>
  <section class="container py-5">
    <NotificationToast ref="notificationToast" />
    <div class="row">
      <div class="col-md-6">
        <h2 class="text-gradient mb-4">Mon Profil</h2>
        <button @click="showForm = !showForm" class="btn btn-primary mb-3" type="button">
          {{ showForm ? 'Annuler' : 'Modifier le profil' }}
        </button>
        <form v-if="showForm" @submit.prevent="handleUpdateProfile" class="card p-4 shadow">
          <div class="mb-3">
            <label for="name" class="form-label">Nom</label>
            <input
              v-model="profileData.name"
              type="text"
              class="form-control"
              id="name"
              required
            />
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              v-model="profileData.email"
              type="email"
              class="form-control"
              id="email"
              required
            />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Nouveau mot de passe (optionnel)</label>
            <input
              v-model="profileData.password"
              type="password"
              class="form-control"
              id="password"
              minlength="6"
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}"
              title="Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre"
            />
            <div class="form-text">Laissez vide pour garder le mot de passe actuel. Sinon, il doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre.</div>
          </div>
          <button type="submit" class="btn btn-success w-100" :disabled="userStore.loading">
            <span v-if="userStore.loading" class="spinner-border spinner-border-sm" role="status"></span>
            Mettre à jour
          </button>
          <p v-if="userStore.error" class="text-danger mt-3">{{ userStore.error }}</p>
          <p v-if="successMessage" class="text-success mt-3">{{ successMessage }}</p>
        </form>
      </div>
      <div class="col-md-6">
        <h2 class="text-gradient mb-4">Mes Commandes</h2>
        <button @click="router.push('/products')" class="btn btn-success mb-3">
          Nouvelle commande
        </button>
        <div v-if="orders.length === 0" class="card p-4 shadow">
          <p>Aucune commande trouvée.</p>
        </div>
        <div v-else class="card p-4 shadow">
          <div v-if="loadingOrders" class="text-center p-4">
            <div class="spinner-border" role="status">
              <span class="visually-hidden">Chargement...</span>
            </div>
          </div>
          <div v-else>
            <div class="mb-3">
              <label for="statusFilter" class="form-label">Filtrer par statut</label>
              <select v-model="filterStatus" class="form-select" id="statusFilter">
                <option value="all">Tous</option>
                <option value="en attente">En attente</option>
                <option value="confirmée">Confirmée</option>
                <option value="expédiée">Expédiée</option>
                <option value="livrée">Livrée</option>
                <option value="annulée">Annulée</option>
              </select>
            </div>
            <div class="table-responsive">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Total (FCFA)</th>
                    <th>Statut</th>
                    <th>Détails</th>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="order in filteredOrders" :key="order.id">
                    <tr>
                      <td>{{ new Date(order.created_at).toLocaleDateString() }}</td>
                      <td>{{ order.total_price }}</td>
                      <td>
                        <span :class="statusClass(order.status)">{{ order.status }}</span>
                      </td>
                      <td>
                        <button class="btn btn-sm btn-outline-primary" @click="toggleDetails(order.id)">
                          {{ expandedOrder === order.id ? 'Cacher' : 'Voir' }}
                        </button>
                      </td>
                    </tr>
                    <tr v-if="expandedOrder === order.id" :key="order.id + '-details'">
                      <td colspan="4">
                        <ul>
                          <li v-for="item in order.items" :key="item.id">
                            {{ item.name }} - Quantité: {{ item.quantity }} - Prix: {{ item.price }} FCFA
                          </li>
                        </ul>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
            <nav aria-label="Page navigation example" class="mt-3">
              <ul class="pagination justify-content-center">
                <li class="page-item" :class="{ disabled: currentPage === 1 }">
                  <button class="page-link" @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">Précédent</button>
                </li>
                <li
                  v-for="page in totalPages"
                  :key="page"
                  class="page-item"
                  :class="{ active: currentPage === page }"
                >
                  <button class="page-link" @click="goToPage(page)">{{ page }}</button>
                </li>
                <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                  <button class="page-link" @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages">Suivant</button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user.js'
import api from '../services/api.js'

export default {
  setup() {
    const router = useRouter()
    const userStore = useUserStore()
    const profileData = ref({ name: '', email: '', password: '' })
    const orders = ref([])
    const successMessage = ref('')
    const showForm = ref(false)
    const expandedOrder = ref(null)
    const filterStatus = ref('all')
    const loadingOrders = ref(false)

    const fetchProfile = async () => {
      try {
        console.log('Fetching profile...')
        const response = await api.get('/users/profile')
        console.log('Profile response:', response.data)
        profileData.value = { ...response.data, password: '' }
        console.log('Profile data set:', profileData.value)
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      }
    }

    const fetchOrders = async () => {
      console.log('Fetching orders...')
      loadingOrders.value = true
      try {
        const response = await api.get('/orders/user/orders')
        console.log('Orders response:', response.data)
        if (Array.isArray(response.data)) {
          orders.value = response.data
          console.log('Orders set:', orders.value)
        } else {
          console.error('Orders response is not an array:', response.data)
          orders.value = []
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error)
        orders.value = []
      } finally {
      loadingOrders.value = false
      }
    }

    const handleUpdateProfile = async () => {
      try {
        userStore.error = null
        // Validate password if provided
        if (profileData.value.password) {
          const passwordRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/
          if (!passwordRegex.test(profileData.value.password)) {
            userStore.error = 'Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre.'
            return
          }
        }
        await userStore.updateProfile(profileData.value)
        successMessage.value = 'Profil mis à jour avec succès!'
        // Clear password field
        profileData.value.password = ''
      } catch (error) {
        successMessage.value = ''
      }
    }

    const statusClass = (status) => {
      switch (status.toLowerCase()) {
        case 'pending':
        case 'en attente':
          return 'badge bg-warning'
        case 'confirmed':
        case 'confirmée':
          return 'badge bg-info'
        case 'shipped':
        case 'expédiée':
          return 'badge bg-primary'
        case 'delivered':
        case 'livrée':
          return 'badge bg-success'
        case 'cancelled':
        case 'annulée':
          return 'badge bg-danger'
        default:
          return 'badge bg-secondary'
      }
    }

    const currentPage = ref(1)
    const itemsPerPage = ref(5)

    const filteredOrders = computed(() => {
      const validOrders = orders.value.filter(order => order && order.id !== undefined)
      let filtered = filterStatus.value === 'all'
        ? validOrders
        : validOrders.filter(order => order.status.toLowerCase() === filterStatus.value.toLowerCase())
      // Pagination slice
      const start = (currentPage.value - 1) * itemsPerPage.value
      const end = start + itemsPerPage.value
      return filtered.slice(start, end)
    })

    const toggleDetails = (orderId) => {
      expandedOrder.value = expandedOrder.value === orderId ? null : orderId
    }

    const totalPages = computed(() => {
      const validOrders = orders.value.filter(order => order && order.id !== undefined)
      const filteredCount = filterStatus.value === 'all'
        ? validOrders.length
        : validOrders.filter(order => order.status.toLowerCase() === filterStatus.value.toLowerCase()).length
      return Math.ceil(filteredCount / itemsPerPage.value)
    })

    const goToPage = (page) => {
      if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
      }
    }

    onMounted(() => {
      fetchProfile()
      fetchOrders()
    })

    return {
      router,
      userStore,
      profileData,
      orders,
      successMessage,
      showForm,
      expandedOrder,
      filterStatus,
      filteredOrders,
      loadingOrders,
      handleUpdateProfile,
      statusClass,
      toggleDetails,
      currentPage,
      totalPages,
      goToPage
    }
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
