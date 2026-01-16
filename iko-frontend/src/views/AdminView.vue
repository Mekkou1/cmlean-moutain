<template>
  <section class="container py-5">
    <div v-if="!userStore.isAuthenticated || userStore.role !== 'admin'">
      <h2 class="text-gradient mb-4 text-center">Accès Administrateur</h2>
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card p-4 shadow">
            <p class="text-center">Vous devez être connecté en tant qu'administrateur pour accéder à cette page.</p>
            <router-link to="/login" class="btn btn-success w-100">Se connecter</router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <h2 class="text-gradient mb-4">Interface d’administration</h2>

      <div class="admin-tabs mb-4 d-flex gap-3">
        <button class="btn" :class="tab === 'products' ? 'btn-success' : 'btn-outline-success'" @click="tab = 'products'">Produits</button>
        <button class="btn" :class="tab === 'categories' ? 'btn-success' : 'btn-outline-success'" @click="tab = 'categories'">Catégories</button>
        <button class="btn" :class="tab === 'orders' ? 'btn-success' : 'btn-outline-success'" @click="tab = 'orders'">Commandes</button>
        <button class="btn" :class="tab === 'messages' ? 'btn-success' : 'btn-outline-success'" @click="tab = 'messages'">Messages</button>
      </div>

      <!-- Gestion des produits -->
      <div v-if="tab === 'products'">
        <h4 class="mb-3">Produits</h4>
        <form @submit.prevent="createProduct" enctype="multipart/form-data" class="mb-4">
          <div class="row g-3">
            <div class="col-md-3">
              <input v-model="newProduct.name" class="form-control" placeholder="Nom du produit" required />
            </div>
            <div class="col-md-2">
              <input v-model="newProduct.price" type="number" class="form-control" placeholder="Prix" required />
            </div>
            <div class="col-md-2">
              <input v-model="newProduct.stock" type="number" class="form-control" placeholder="Stock" required />
            </div>
            <div class="col-md-3">
              <select v-model="newProduct.category" class="form-control" required>
                <option value="">Sélectionner catégorie</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.name">{{ cat.name }}</option>
              </select>
            </div>
            <div class="col-md-4">
              <textarea v-model="newProduct.description" class="form-control" placeholder="Description" rows="2"></textarea>
            </div>
            <div class="col-md-3">
              <input type="file" ref="imageInput" @change="handleImageChange" class="form-control" accept="image/*" />
            </div>
            <div class="col-md-2">
              <button type="submit" class="btn btn-success">{{ editingProduct ? 'Modifier Produit' : 'Ajouter Produit' }}</button>
              <button v-if="editingProduct" type="button" @click="cancelEdit" class="btn btn-secondary ms-2">Annuler</button>
            </div>
          </div>
        </form>
        <table class="table table-hover table-bordered">
          <thead class="table-light">
            <tr>
              <th>Nom</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Catégorie</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>{{ product.name }}</td>
              <td>{{ product.price }} FCFA</td>
              <td>{{ product.stock }}</td>
              <td>{{ product.category }}</td>
              <td>
                <button @click="editProduct(product)" class="btn btn-warning btn-sm me-2">Modifier</button>
                <button @click="deleteProduct(product)" class="btn btn-danger btn-sm">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Gestion des catégories -->
      <div v-if="tab === 'categories'">
        <h4 class="mb-3">Catégories</h4>
        <form @submit.prevent="createCategory" class="mb-4">
          <div class="row g-3">
            <div class="col-md-4">
              <input v-model="newCategory.name" class="form-control" placeholder="Nom de la catégorie" required />
            </div>
            <div class="col-md-2">
              <button type="submit" class="btn btn-success">{{ editingCategory ? 'Modifier Catégorie' : 'Ajouter Catégorie' }}</button>
              <button v-if="editingCategory" type="button" @click="cancelEditCategory" class="btn btn-secondary ms-2">Annuler</button>
            </div>
          </div>
        </form>
        <table class="table table-hover table-bordered">
          <thead class="table-light">
            <tr>
              <th>Nom</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="category in categories" :key="category.id">
              <td>{{ category.name }}</td>
              <td>
                <button @click="editCategory(category)" class="btn btn-warning btn-sm me-2">Modifier</button>
                <button @click="deleteCategory(category)" class="btn btn-danger btn-sm">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Gestion des commandes -->
      <div v-if="tab === 'orders'">
        <h4 class="mb-3">Commandes</h4>

        <!-- Filtres -->
        <div class="row g-3 mb-4">
          <div class="col-md-4">
            <select v-model="filters.status" @change="onFilterChange" class="form-control">
              <option value="">Tous les statuts</option>
              <option value="en attente">En attente</option>
              <option value="confirmée">Confirmée</option>
              <option value="expédiée">Expédiée</option>
              <option value="livrée">Livrée</option>
              <option value="annulée">Annulée</option>
            </select>
          </div>
          <div class="col-md-4">
            <input v-model="filters.name" @input="debounceFetch" type="text" class="form-control" placeholder="Rechercher par nom" />
          </div>
          <div class="col-md-4">
            <button @click="resetFilters" class="btn btn-secondary w-100">Réinitialiser</button>
          </div>
        </div>

        <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>

        <table class="table table-hover table-bordered">
          <thead class="table-light">
            <tr>
              <th>Client</th>
              <th>Produits</th>
              <th>Date</th>
              <th>Total</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td>
                <span class="client-name" @click="toggleTooltip(order.id)" tabindex="0">
                  {{ order.name }}
                  <div class="tooltip-content" v-show="tooltips[order.id]">
                    <p><strong>Nom:</strong> {{ order.name }}</p>
                    <p><strong>Téléphone:</strong> {{ order.phone }}</p>
                    <p><strong>Adresse:</strong> {{ order.address }}</p>
                  </div>
                </span>
              </td>
              <td>
                <small v-if="order.items && order.items.length">
                  <span v-for="(item, index) in order.items" :key="item.id">
                    {{ item.name }} ({{ item.quantity }})
                    <span v-if="index < order.items.length - 1">, </span>
                  </span>
                </small>
                <small v-else>
                  Aucun produit
                </small>
              </td>
              <td>{{ new Date(order.created_at).toLocaleDateString() }}</td>
              <td>{{ order.total_price }} FCFA</td>
              <td>
                <select :value="order.status" @change="updateStatus(order.id, $event.target.value)" class="form-select">
                  <option value="en attente">En attente</option>
                  <option value="confirmée">Confirmée</option>
                  <option value="expédiée">Expédiée</option>
                  <option value="livrée">Livrée</option>
                  <option value="annulée">Annulée</option>
                </select>
              </td>
              <td>
                <button @click="deleteOrder(order)" class="btn btn-danger btn-sm">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="d-flex justify-content-between align-items-center mt-3">
          <div>
            <small>Affichage de {{ (pagination.page - 1) * pagination.limit + 1 }} à {{ Math.min(pagination.page * pagination.limit, pagination.total) }} sur {{ pagination.total }} commandes</small>
          </div>
          <nav>
            <ul class="pagination mb-0">
              <li class="page-item" :class="{ disabled: pagination.page <= 1 }">
                <button class="page-link" @click="changePage(pagination.page - 1)">Précédent</button>
              </li>
              <li v-for="page in visiblePages" :key="page" class="page-item" :class="{ active: page === pagination.page }">
                <button class="page-link" @click="changePage(page)">{{ page }}</button>
              </li>
              <li class="page-item" :class="{ disabled: pagination.page >= totalPages }">
                <button class="page-link" @click="changePage(pagination.page + 1)">Suivant</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <!-- Gestion des messages -->
      <div v-if="tab === 'messages'">
        <h4 class="mb-3">Messages de contact</h4>

        <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>

        <table class="table table-hover table-bordered">
          <thead class="table-light">
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="message in messages" :key="message.id" :class="{ 'table-warning': message.status === 'unread' }">
              <td>{{ message.name }}</td>
              <td>{{ message.email }}</td>
              <td>
                <span class="message-preview" @click="showMessageDetails(message)" style="cursor: pointer;">
                  {{ message.message.length > 50 ? message.message.substring(0, 50) + '...' : message.message }}
                </span>
              </td>
              <td>{{ new Date(message.created_at).toLocaleDateString() }}</td>
              <td>
                <select :value="message.status" @change="updateMessageStatus(message.id, $event.target.value)" class="form-select">
                  <option value="unread">Non lu</option>
                  <option value="read">Lu</option>
                  <option value="replied">Répondu</option>
                </select>
              </td>
              <td>
                <button @click="deleteMessage(message)" class="btn btn-danger btn-sm">Supprimer</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal pour les détails de commande -->
      <div v-if="showModal" class="modal fade show d-block" tabindex="-1" style="background-color: rgba(0,0,0,0.5);">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Détails de la commande #{{ selectedOrder.id }}</h5>
              <button type="button" class="btn-close" @click="showModal = false"></button>
            </div>
            <div class="modal-body">
              <p><strong>Client:</strong> {{ selectedOrder.name }}</p>
              <p><strong>Téléphone:</strong> {{ selectedOrder.phone }}</p>
              <p><strong>Adresse:</strong> {{ selectedOrder.address }}</p>
              <p><strong>Total:</strong> {{ selectedOrder.total_price }} FCFA</p>
              <p><strong>Statut:</strong> {{ selectedOrder.status }}</p>
              <p><strong>Date:</strong> {{ new Date(selectedOrder.created_at).toLocaleDateString() }}</p>
              <h6>Articles:</h6>
              <ul class="list-group">
                <li v-for="item in selectedOrder.items" :key="item.id" class="list-group-item">
                  <strong>{{ item.name }}</strong> - Quantité: {{ item.quantity }} - Prix unitaire: {{ item.unit_price }} FCFA - Total: {{ item.price }} FCFA
                </li>
              </ul>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="showModal = false">Fermer</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal pour les détails du message -->
      <div v-if="showMessageModal" class="modal fade show d-block" tabindex="-1" style="background-color: rgba(0,0,0,0.5);">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Message de {{ selectedMessage.name }}</h5>
              <button type="button" class="btn-close" @click="showMessageModal = false"></button>
            </div>
            <div class="modal-body">
              <p><strong>Nom:</strong> {{ selectedMessage.name }}</p>
              <p><strong>Email:</strong> <a :href="'mailto:' + selectedMessage.email">{{ selectedMessage.email }}</a></p>
              <p><strong>Date:</strong> {{ new Date(selectedMessage.created_at).toLocaleString() }}</p>
              <p><strong>Statut:</strong> {{ selectedMessage.status }}</p>
              <h6>Message:</h6>
              <div class="message-content border p-3 bg-light">
                {{ selectedMessage.message }}
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="showMessageModal = false">Fermer</button>
            </div>
          </div>
        </div>
      </div>
    </div> <!-- ✅ fermeture du v-else -->
  </section>
</template>

<script>
import api from '../services/api.js'
import { ref, onMounted, computed } from 'vue'
import { useUserStore } from '../stores/user.js'

export default {
  setup() {
    const userStore = useUserStore()
    const tab = ref('products')
    const products = ref([])
    const categories = ref([])
    const orders = ref([])
    const messages = ref([])
    const newProduct = ref({ name: '', price: '', stock: '', category: '', description: '' })
    const newCategory = ref({ name: '' })
    const selectedImage = ref(null)
    const imageInput = ref(null)
    const selectedOrder = ref({})
    const showModal = ref(false)
    const selectedMessage = ref({})
    const showMessageModal = ref(false)
    const editingProduct = ref(null)
    const editingCategory = ref(null)
    const errorMessage = ref('')
    const isFetchingOrders = ref(false)
    const isFetchingProducts = ref(false)
    const isFetchingCategories = ref(false)
    const isFetchingMessages = ref(false)
    const tooltips = ref({})

    const toggleTooltip = (id) => {
      tooltips.value[id] = !tooltips.value[id]
    }

    const filters = ref({
      status: '',
      name: ''
    })

    const pagination = ref({
      page: 1,
      limit: 10,
      total: 0
    })

    const debounceTimer = ref(null)

    const fetchProducts = async () => {
      console.log('fetchProducts called')
      if (isFetchingProducts.value) return
      isFetchingProducts.value = true
      try {
        console.log('Fetching products from API')
        const response = await api.get('/products')
        console.log('Products response:', response.data)
        products.value = response.data
      } catch (error) {
        console.error('Erreur lors du chargement des produits:', error)
      } finally {
        isFetchingProducts.value = false
      }
    }

    const fetchCategories = async () => {
      console.log('fetchCategories called')
      if (isFetchingCategories.value) return
      isFetchingCategories.value = true
      try {
        console.log('Fetching categories from API')
        const response = await api.get('/categories')
        console.log('Categories response:', response.data)
        categories.value = response.data
      } catch (error) {
        console.error('Erreur lors du chargement des catégories:', error)
      } finally {
        isFetchingCategories.value = false
      }
    }

    const fetchOrders = async () => {
      if (isFetchingOrders.value) return
      isFetchingOrders.value = true
      try {
        console.log('Fetching orders from frontend')
        errorMessage.value = ''
        const params = {
          page: pagination.value.page,
          limit: pagination.value.limit
        }
        if (filters.value.status) params.status = filters.value.status
        if (filters.value.name) params.name = filters.value.name
        const queryString = new URLSearchParams(params).toString()
        console.log('Query string:', queryString)
        const response = await api.get(`/orders?${queryString}`)
        console.log('Response received:', response.data)
        const data = response.data
        orders.value = data.orders
        pagination.value.total = data.total
        console.log('Orders set:', orders.value.length, 'Total:', pagination.value.total)
      } catch (error) {
        console.error('Erreur lors du chargement des commandes:', error)
        errorMessage.value = 'Erreur lors du chargement des commandes: ' + error.message
      } finally {
        isFetchingOrders.value = false
      }
    }

    const fetchMessages = async () => {
      console.log('fetchMessages called')
      if (isFetchingMessages.value) return
      isFetchingMessages.value = true
      try {
        console.log('Fetching messages from API')
        const response = await api.get('/messages')
        console.log('Messages response:', response.data)
        messages.value = response.data
      } catch (error) {
        console.error('Erreur lors du chargement des messages:', error)
      } finally {
        isFetchingMessages.value = false
      }
    }

    const handleImageChange = (event) => {
      selectedImage.value = event.target.files[0]
    }

    const createProduct = async () => {
      try {
        console.log('=== FRONTEND CREATE/UPDATE PRODUCT START ===')
        console.log('New product data:', newProduct.value)
        console.log('Selected image:', selectedImage.value ? {
          name: selectedImage.value.name,
          size: selectedImage.value.size,
          type: selectedImage.value.type
        } : 'No image selected')

        const formData = new FormData()
        formData.append('name', newProduct.value.name)
        formData.append('price', newProduct.value.price)
        formData.append('stock', newProduct.value.stock)
        formData.append('category', newProduct.value.category)
        formData.append('description', newProduct.value.description)
        if (selectedImage.value) {
          formData.append('image', selectedImage.value)
          console.log('Image appended to FormData')
        } else {
          console.log('No image appended to FormData')
        }

        console.log('FormData contents:')
        for (let [key, value] of formData.entries()) {
          if (value instanceof File) {
            console.log(`${key}: File(${value.name}, ${value.size} bytes, ${value.type})`)
          } else {
            console.log(`${key}: ${value}`)
          }
        }

        let response
        if (editingProduct.value) {
          console.log('Sending PUT request to update product ID:', editingProduct.value.id)
          response = await api.put(`/products/${editingProduct.value.id}`, formData)
          console.log('Update response:', response)
          editingProduct.value = null
        } else {
          console.log('Sending POST request to create product')
          response = await api.post('/products', formData)
          console.log('Create response:', response)
        }

        console.log('Product operation successful')
        newProduct.value = { name: '', price: '', stock: '', category: '', description: '' }
        selectedImage.value = null
        // Reset the file input
        if (imageInput.value) {
          imageInput.value.value = ''
        }
        fetchProducts()
        console.log('=== FRONTEND CREATE/UPDATE PRODUCT END ===')
      } catch (error) {
        console.error('Erreur lors de la création ou mise à jour du produit:', error)
        console.error('Error details:', error.response ? error.response.data : error.message)
      }
    }

    const createCategory = async () => {
      try {
        if (editingCategory.value) {
          await api.put(`/categories/${editingCategory.value.id}`, newCategory.value)
          editingCategory.value = null
        } else {
          await api.post('/categories', newCategory.value)
        }
        newCategory.value = { name: '' }
        fetchCategories()
      } catch (error) {
        console.error('Erreur lors de la création ou mise à jour de la catégorie:', error)
      }
    }

    const showDetails = async (orderId) => {
      try {
        console.log('Fetching order details for ID:', orderId)
        const response = await api.get(`/orders/${orderId}`)
        console.log('Order details response:', response.data)
        selectedOrder.value = response.data
        showModal.value = true
      } catch (error) {
        console.error('Erreur lors du chargement des détails de la commande:', error)
      }
    }

    const updateStatus = async (orderId, status) => {
      try {
        await api.put(`/orders/${orderId}/status`, { status })
        fetchOrders()
      } catch (error) {
        console.error('Erreur lors de la mise à jour du statut:', error)
      }
    }

    const editProduct = (product) => {
      editingProduct.value = product
      newProduct.value = {
        name: product.name,
        price: product.price,
        stock: product.stock,
        category: product.category,
        description: product.description
      }
      selectedImage.value = null
      tab.value = 'products'
    }

    const cancelEdit = () => {
      editingProduct.value = null
      newProduct.value = { name: '', price: '', stock: '', category: '', description: '' }
      selectedImage.value = null
      if (imageInput.value) {
        imageInput.value.value = ''
      }
    }

    const editCategory = (category) => {
      editingCategory.value = category
      newCategory.value = { name: category.name }
      tab.value = 'categories'
    }

    const deleteCategory = async (category) => {
      if (confirm(`Êtes-vous sûr de vouloir supprimer la catégorie "${category.name}" ?`)) {
        try {
          await api.delete(`/categories/${category.id}`)
          fetchCategories()
        } catch (error) {
          console.error('Erreur lors de la suppression de la catégorie:', error)
        }
      }
    }

    const deleteProduct = async (product) => {
      if (confirm(`Êtes-vous sûr de vouloir supprimer le produit "${product.name}" ?`)) {
        try {
          await api.delete(`/products/${product.id}`)
          fetchProducts()
        } catch (error) {
          console.error('Erreur lors de la suppression du produit:', error)
        }
      }
    }

    const cancelEditCategory = () => {
      editingCategory.value = null
      newCategory.value = { name: '' }
    }

    const deleteOrder = async (order) => {
      if (confirm(`Êtes-vous sûr de vouloir supprimer la commande "${order.id}" ?`)) {
        try {
          console.log('Deleting order ID:', order.id)
          await api.delete(`/orders/${order.id}`)
          fetchOrders()
        } catch (error) {
          console.error('Erreur lors de la suppression de la commande:', error)
        }
      }
    }

    const showMessageDetails = (message) => {
      selectedMessage.value = message
      showMessageModal.value = true
    }

    const updateMessageStatus = async (messageId, status) => {
      try {
        await api.put(`/messages/${messageId}/status`, { status })
        fetchMessages()
      } catch (error) {
        console.error('Erreur lors de la mise à jour du statut du message:', error)
      }
    }

    const deleteMessage = async (message) => {
      if (confirm(`Êtes-vous sûr de vouloir supprimer le message de "${message.name}" ?`)) {
        try {
          await api.delete(`/messages/${message.id}`)
          fetchMessages()
        } catch (error) {
          console.error('Erreur lors de la suppression du message:', error)
        }
      }
    }

    const debounceFetch = () => {
      clearTimeout(debounceTimer.value)
      debounceTimer.value = setTimeout(() => {
        pagination.value.page = 1 // reset to first page on filter change
        fetchOrders()
      }, 500)
    }

    const onFilterChange = () => {
      pagination.value.page = 1
      fetchOrders()
    }

    const changePage = (page) => {
      if (page >= 1 && page <= totalPages.value) {
        pagination.value.page = page
        fetchOrders()
      }
    }

    const resetFilters = () => {
      filters.value = { status: '', name: '' }
      pagination.value.page = 1
      fetchOrders()
    }

    const totalPages = computed(() => Math.ceil(pagination.value.total / pagination.value.limit))

    const visiblePages = computed(() => {
      const total = totalPages.value
      const current = pagination.value.page
      const pages = []
      const maxVisible = 5
      let start = Math.max(1, current - Math.floor(maxVisible / 2))
      let end = Math.min(total, start + maxVisible - 1)
      start = Math.max(1, end - maxVisible + 1)
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      return pages
    })

    onMounted(() => {
      fetchProducts()
      fetchCategories()
      fetchOrders()
      fetchMessages()
    })

    return {
      userStore,
      tab,
      products,
      categories,
      orders,
      messages,
      newProduct,
      newCategory,
      selectedOrder,
      showModal,
      selectedMessage,
      showMessageModal,
      editingProduct,
      editingCategory,
      errorMessage,
      isFetchingOrders,
      isFetchingProducts,
      isFetchingCategories,
      isFetchingMessages,
      tooltips,
      toggleTooltip,
      filters,
      pagination,
      imageInput,
      createProduct,
      createCategory,
      showDetails,
      updateStatus,
      handleImageChange,
      editProduct,
      cancelEdit,
      editCategory,
      deleteCategory,
      deleteProduct,
      cancelEditCategory,
      deleteOrder,
      showMessageDetails,
      updateMessageStatus,
      deleteMessage,
      debounceFetch,
      changePage,
      resetFilters,
      totalPages,
      visiblePages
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
.admin-tabs .btn {
  transition: all 0.3s ease;
}
.table-hover tbody tr:hover {
  background-color: #f0fff0;
}

/* Tooltip styles */
.client-name {
  position: relative;
  cursor: pointer;
  outline: none;
}

.tooltip-content {
  visibility: hidden;
  opacity: 0;
  width: 220px;
  background-color: #333;
  color: #fff;
  text-align: left;
  border-radius: 6px;
  padding: 10px;
  position: absolute;
  z-index: 1000;
  bottom: 125%;
  left: 50%;
  margin-left: -110px;
  transition: opacity 0.3s;
  pointer-events: none;
  font-size: 0.9rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.tooltip-content::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #333 transparent transparent transparent;
}

.client-name:hover .tooltip-content,
.client-name:focus .tooltip-content {
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
}

/* Responsive tooltip for mobile and tablet */
@media (max-width: 767px) {
  .tooltip-content {
    width: 90vw;
    left: 5vw;
    margin-left: 0;
    bottom: auto;
    top: 100%;
    font-size: 1rem;
  }

  .tooltip-content::after {
    top: auto;
    bottom: 100%;
    border-color: transparent transparent #333 transparent;
  }
}
</style>
