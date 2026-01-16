<template>
  <section class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-6">
        <h2 class="text-gradient mb-4 text-center">Connexion</h2>
        <form @submit.prevent="handleLogin" class="card p-4 shadow">
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              v-model="credentials.email"
              type="email"
              class="form-control"
              id="email"
              required
            />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Mot de passe</label>
            <input
              v-model="credentials.password"
              type="password"
              class="form-control"
              id="password"
              autocomplete="current-password"
              required
            />
          </div>
          <button type="submit" class="btn btn-success w-100" :disabled="userStore.loading">
            <span v-if="userStore.loading" class="spinner-border spinner-border-sm" role="status"></span>
            Se connecter
          </button>
          <p v-if="userStore.error" class="text-danger mt-3">{{ userStore.error }}</p>
        </form>
        <p class="text-center mt-3">
          Pas encore de compte ? <router-link to="/register">S'inscrire</router-link>
        </p>
      </div>
    </div>
  </section>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user.js'

export default {
  setup() {
    const userStore = useUserStore()
    const router = useRouter()
    const credentials = ref({ email: '', password: '' })

    const handleLogin = async () => {
      try {
        await userStore.login(credentials.value)
        if (userStore.isAuthenticated) {
          router.push('/')
        }
      } catch (error) {
        // Error handled in store
      }
    }

    return {
      userStore,
      credentials,
      handleLogin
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
