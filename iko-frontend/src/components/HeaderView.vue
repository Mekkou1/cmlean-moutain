<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
    <div class="container">
      <div class="d-flex justify-content-between align-items-start d-lg-none w-100">
        <div class="d-flex flex-column flex-grow-1">
          <router-link to="/" class="navbar-brand fw-bold text-gradient">IKO</router-link>
          <div v-if="userStore.isAuthenticated" class="dropdown mt-1">
            <button class="btn btn-link text-dark dropdown-toggle p-0" type="button" id="mobileUserDropdown" data-bs-toggle="dropdown">
              {{ userStore.name || userStore.email }}
            </button>
            <ul class="dropdown-menu">
              <li><router-link to="/profile" class="dropdown-item" @click="closeMobileDropdown">Mon Profil</router-link></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" @click="logout">Déconnexion</a></li>
            </ul>
          </div>
          <div v-if="!userStore.isAuthenticated" class="mt-1">
            <router-link to="/login" class="btn btn-link text-dark">
              <i class="bi bi-person"></i>
            </router-link>
          </div>
        </div>
        <div class="d-flex flex-shrink-0">
          <router-link to="/about" class="btn btn-link text-dark">
            <i class="bi bi-info-circle"></i>
          </router-link>
          <router-link to="/products" class="btn btn-link text-dark">
            <i class="bi bi-shop"></i>
          </router-link>
          <router-link to="/contact" class="btn btn-link text-dark">
            <i class="bi bi-envelope"></i>
          </router-link>
          <router-link v-if="userStore.role === 'admin'" to="/admin" class="btn btn-link text-dark">
            <i class="bi bi-gear"></i>
          </router-link>
          <router-link to="/cart" class="btn btn-link text-dark position-relative">
            <i class="bi bi-cart"></i>
            <span v-if="cartStore.totalQuantity > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">{{ cartStore.totalQuantity }}</span>
          </router-link>
        </div>
        <!-- Removed hamburger button for mobile menu -->
        <!-- <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button> -->
      </div>

      <div class="d-none d-lg-flex align-items-center">
        <router-link to="/" class="navbar-brand fw-bold text-gradient me-5">IKO</router-link>
      </div>

      <div class="collapse navbar-collapse" id="navbarNav" ref="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item me-4"><router-link to="/" class="nav-link" @click="closeMenu">Accueil</router-link></li>
          <li class="nav-item me-4"><router-link to="/about" class="nav-link" @click="closeMenu">À propos</router-link></li>
          <li class="nav-item me-4 d-none d-lg-block"><router-link to="/products" class="nav-link" @click="closeMenu">Produits</router-link></li>
          <li class="nav-item me-4 d-none d-lg-block">
            <router-link to="/cart" class="nav-link" @click="closeMenu">
              Panier
              <span v-if="cartStore.totalQuantity > 0" class="badge bg-success ms-1">{{ cartStore.totalQuantity }}</span>
            </router-link>
          </li>
          <li class="nav-item me-4"><router-link to="/contact" class="nav-link" @click="closeMenu">Contact</router-link></li>
          <li v-if="userStore.role === 'admin'" class="nav-item me-4"><router-link to="/admin" class="nav-link" @click="closeMenu">Admin</router-link></li>
        </ul>
        <ul class="navbar-nav ms-auto">
          <li v-if="!userStore.isAuthenticated" class="nav-item">
            <router-link to="/login" class="nav-link" @click="closeMenu">Connexion</router-link>
          </li>
          <li v-if="!userStore.isAuthenticated" class="nav-item">
            <router-link to="/register" class="nav-link" @click="closeMenu">Inscription</router-link>
          </li>
          <li v-if="userStore.isAuthenticated" class="nav-item me-3 d-none d-lg-block">
            <NotificationMenu />
          </li>
          <li v-if="userStore.isAuthenticated" class="nav-item dropdown d-none d-lg-block">
            <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
              {{ userStore.name || userStore.email }}
            </a>
            <ul class="dropdown-menu">
              <li><router-link to="/profile" class="dropdown-item" @click="closeMenu">Mon Profil</router-link></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" @click="logout">Déconnexion</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref } from 'vue'
import { useUserStore } from '../stores/user.js'
import { useCartStore } from '../stores/cart.js'
import { useRouter } from 'vue-router'
import NotificationMenu from './NotificationMenu.vue'
import { usePWAInstall } from '../composables/usePWAInstall.js'

export default {
  name: 'Header',
  components: {
    NotificationMenu
  },
  setup() {
    const userStore = useUserStore()
    const cartStore = useCartStore()
    const router = useRouter()
    const navbarNav = ref(null)

    // PWA install composable
    const { canInstall, installPWA } = usePWAInstall()

    const logout = () => {
      userStore.logout()
      router.push('/')
    }

    const closeMenu = () => {
      if (navbarNav.value) {
        const bsCollapse = new bootstrap.Collapse(navbarNav.value, {
          hide: true
        })
        bsCollapse.hide()
      }
    }

    const closeMobileDropdown = () => {
      // Fermer le dropdown mobile après navigation
      const dropdown = document.getElementById('mobileUserDropdown')
      if (dropdown) {
        const bsDropdown = new bootstrap.Dropdown(dropdown)
        bsDropdown.hide()
      }
    }

    return {
      userStore,
      cartStore,
      logout,
      closeMenu,
      closeMobileDropdown,
      canInstall,
      installPWA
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
.nav-link {
  transition: all 0.3s ease;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}
.nav-link:hover {
  color: #32cd32;
  font-weight: 500;
}
</style>
