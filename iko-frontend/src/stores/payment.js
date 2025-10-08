// src/stores/payment.js
import { defineStore } from 'pinia'
import api from '../services/api.js'

export const usePaymentStore = defineStore('payment', {
  state: () => ({
    paymentResponse: null,
    paymentError: null,
    paymentLoading: false
  }),
  actions: {
    async initiatePayment(orderId, paymentMethod, amount) {
      this.paymentLoading = true
      this.paymentError = null
      try {
        const response = await api.post('/payments/initiate', {
          orderId,
          paymentMethod,
          amount
        })
        this.paymentResponse = response.data
        return response.data
      } catch (error) {
        this.paymentError = error.response?.data || error.message
        throw error
      } finally {
        this.paymentLoading = false
      }
    },
    async getPaymentStatus(paymentId) {
      try {
        const response = await api.get(`/payments/status/${paymentId}`)
        return response.data
      } catch (error) {
        throw error
      }
    }
  }
})
