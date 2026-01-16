// src/store/user.js
import { defineStore } from 'pinia'
import api from '../services/api.js'
import io from 'socket.io-client'
import { computed } from 'vue'

export const useUserStore = defineStore('user', {
  state: () => ({
    id: null,
    name: '',
    email: '',
    role: 'user',
    isAuthenticated: false,
    loading: false,
    error: null,
    socket: null,
    notifications: []
  }),
  getters: {
    unreadCount: (state) => state.notifications.filter(n => !n.read).length
  },
  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/users/login', credentials)
        const { token, user } = response.data
        localStorage.setItem('token', token)
        this.id = user.id
        this.name = user.name
        this.email = user.email
        this.role = user.role
        this.isAuthenticated = true
        this.initializeSocket()
      } catch (error) {
        this.error = error.response?.data?.error || 'Login failed'
        this.isAuthenticated = false
      } finally {
        this.loading = false
      }
    },
    async register(userData) {
      this.loading = true
      this.error = null
      try {
        const response = await api.post('/users/register', userData)
        this.error = null
        return response.data
      } catch (error) {
        this.error = error.response?.data?.error || 'Registration failed'
        throw error
      } finally {
        this.loading = false
      }
    },
    logout() {
      localStorage.removeItem('token')
      this.id = null
      this.name = ''
      this.email = ''
      this.role = 'user'
      this.isAuthenticated = false
      this.error = null
      if (this.socket) {
        this.socket.disconnect()
        this.socket = null
      }
    },
    async updateProfile(profileData) {
      this.loading = true
      this.error = null
      try {
        const response = await api.put('/users/profile', profileData)
        this.name = profileData.name
        this.email = profileData.email
        return response.data
      } catch (error) {
        this.error = error.response?.data?.error || 'Update failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    initializeAuth() {
      const token = localStorage.getItem('token')
      if (token) {
        this.isAuthenticated = true
        // Optionally, fetch user info from backend to populate state
        this.fetchUserProfile()
      }
    },

    async fetchUserProfile() {
      try {
        const response = await api.get('/users/profile')
        const user = response.data
        this.id = user.id
        this.name = user.name
        this.email = user.email
        this.role = user.role
        this.isAuthenticated = true
        this.initializeSocket()
      } catch (error) {
        this.logout()
      }
    },

    initializeSocket() {
      if (this.socket) {
        this.socket.disconnect()
      }
      const token = localStorage.getItem('token')
      this.socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000', {
        auth: {
          token
        }
      })
      this.socket.on('connect', () => {
        console.log('Socket connected')
      })
      this.socket.on('disconnect', () => {
        console.log('Socket disconnected')
      })
      this.socket.on('orderCreated', (data) => {
        console.log('Order created notification:', data)
        this.addNotification(data)
      })
      this.socket.on('orderStatusUpdated', (data) => {
        console.log('Order status updated notification:', data)
        this.addNotification(data)
      })
      if (this.role === 'admin') {
        this.socket.on('newOrder', (data) => {
          console.log('New order notification:', data)
          this.addNotification(data)
        })
        this.socket.on('orderUpdated', (data) => {
          console.log('Order updated notification:', data)
          this.addNotification(data)
        })
      }
    }
  }
}, { persist: true })
