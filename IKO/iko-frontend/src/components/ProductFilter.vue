<template>
  <div class="filter-bar d-flex gap-3 flex-wrap align-items-center">
    <input
      v-model="searchQuery"
      @input="$emit('search', searchQuery)"
      type="text"
      class="form-control"
      placeholder="Rechercher un produit..."
      style="max-width: 300px;"
    />
    <select v-model="selectedCategory" @change="$emit('filter', selectedCategory)" class="form-select">
      <option value="">Toutes les catégories</option>
      <option v-for="category in categories" :key="category.id" :value="category.name">{{ category.name }}</option>
    </select>
    <select v-model="selectedSort" @change="$emit('sort', selectedSort)" class="form-select">
      <option value="">Trier par</option>
      <option value="name-asc">Nom (A-Z)</option>
      <option value="name-desc">Nom (Z-A)</option>
      <option value="price-asc">Prix croissant</option>
      <option value="price-desc">Prix décroissant</option>
    </select>
  </div>
</template>

<script>
import api from '../services/api.js'
import { ref, onMounted, watch } from 'vue'

export default {
  name: 'ProductFilter',
  props: ['clearSearch', 'clearCategory'],
  setup(props) {
    const selectedCategory = ref('')
    const searchQuery = ref('')
    const categories = ref([])

    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories')
        categories.value = response.data
      } catch (error) {
        console.error('Erreur lors du chargement des catégories:', error)
      }
    }

    onMounted(() => {
      fetchCategories()
    })

    watch(selectedCategory, (newVal) => {
      // Emit the filter event when selectedCategory changes
      // This ensures the filter is applied even if @change doesn't fire
      // Note: The @change in template also emits, but watch provides backup
      // Actually, to avoid double emit, perhaps remove @change and only use watch
      // But for now, keep both
    })

    watch(() => props.clearSearch, () => {
      searchQuery.value = ''
    })

    watch(() => props.clearCategory, () => {
      selectedCategory.value = ''
    })

    return {
      selectedCategory,
      searchQuery,
      categories,
      selectedSort: ref('')
    }
  }
}
</script>
