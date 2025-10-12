// src/store/products.js
import { defineStore } from 'pinia'
import api from '../services/api.js'

export const useProductsStore = defineStore('products', {
  state: () => ({
    all: [],
    filtered: [],
    loading: false
  }),
  actions: {
    async fetchProducts() {
      this.loading = true
      try {
        const response = await api.get('/products')
        this.setProducts(response.data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        this.loading = false
      }
    },
    setProducts(products) {
      // Fix image URL: use absolute URL if already provided (e.g., Supabase), else prepend baseUrl for relative paths
      const baseUrl = import.meta.env.VITE_API_URL.replace('/api', '')
      const fixedProducts = products.map(product => ({
        ...product,
        image: product.image_url
          ? (product.image_url.startsWith('http') ? product.image_url : `${baseUrl}${product.image_url}`)
          : null
      }))
      this.all = fixedProducts
      this.filtered = fixedProducts
    },
    filterByCategory(category) {
      if (category) {
        this.filtered = this.all.filter(p => p.category && p.category.toLowerCase().trim() === category.toLowerCase().trim())
      } else {
        this.filtered = this.all
      }
    },
    getById(id) {
      return this.all.find(p => p.id === parseInt(id))
    }
  }
})
