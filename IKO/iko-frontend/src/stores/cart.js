// src/store/cart.js
import { defineStore } from 'pinia'
import api from '../services/api.js'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    loading: false
  }),
  getters: {
    total: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    totalQuantity: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0)
  },
  actions: {
    async fetchCart(userId) {
      this.loading = true
      try {
        const response = await api.get(`/cart/${userId}`)
        this.items = response.data
      } catch (error) {
        console.error('Error fetching cart:', error)
      } finally {
        this.loading = false
      }
    },
    async addToCart(userId, productId, quantity = 1) {
      try {
        await api.post('/cart/add', { product_id: productId, quantity })
        // Refetch cart after adding
        await this.fetchCart(userId)
      } catch (error) {
        console.error('Error adding to cart:', error)
      }
    },
    async removeFromCart(itemId, userId) {
      try {
        await api.delete(`/cart/${itemId}`)
        // Refetch cart after removing
        await this.fetchCart(userId)
      } catch (error) {
        console.error('Error removing from cart:', error)
      }
    },
    async updateQuantity(itemId, userId, quantity) {
      try {
        await api.put(`/cart/${itemId}`, { quantity })
        // Refetch cart after updating
        await this.fetchCart(userId)
      } catch (error) {
        console.error('Error updating quantity:', error)
      }
    },
    add(product) {
      // Local add for backward compatibility, but prefer addToCart
      const existing = this.items.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({ ...product, quantity: 1 })
      }
    },
    remove(id) {
      this.items = this.items.filter(item => item.id !== id)
    },
    clear() {
      this.items = []
    }
  }
})
