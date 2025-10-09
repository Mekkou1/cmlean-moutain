<template>
  <section class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-6">
        <h2 class="text-gradient mb-4 text-center">Inscription</h2>
        <form @submit.prevent="handleRegister" class="card p-4 shadow">
          <div class="mb-3">
            <label for="name" class="form-label">Nom</label>
            <input
              v-model="userData.name"
              type="text"
              class="form-control"
              id="name"
              required
            />
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              v-model="userData.email"
              type="email"
              class="form-control"
              id="email"
              required
            />
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Mot de passe</label>
            <input
              v-model="userData.password"
              type="password"
              class="form-control"
              id="password"
              minlength="6"
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}"
              title="Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre"
              required
            />
            <div class="form-text">Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre.</div>
          </div>
          <div class="mb-3">
            <label for="passwordConfirm" class="form-label">Confirmer le mot de passe</label>
            <input
              v-model="userData.passwordConfirm"
              type="password"
              class="form-control"
              id="passwordConfirm"
              required
            />
          </div>
          <div v-if="passwordError" class="text-danger mb-3">{{ passwordError }}</div>
          <button type="submit" class="btn btn-success w-100" :disabled="userStore.loading">
            <span v-if="userStore.loading" class="spinner-border spinner-border-sm" role="status"></span>
            S'inscrire
          </button>
          <p v-if="userStore.error" class="text-danger mt-3">{{ userStore.error }}</p>
        </form>
        <p class="text-center mt-3">
          Déjà un compte ? <router-link to="/login">Se connecter</router-link>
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
    const userData = ref({ name: '', email: '', password: '', passwordConfirm: '' })
    const passwordError = ref('')

    const handleRegister = async () => {
      passwordError.value = ''
      const passwordRegex = /(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/
      if (!passwordRegex.test(userData.value.password)) {
        passwordError.value = 'Le mot de passe doit contenir au moins 6 caractères, une majuscule, une minuscule et un chiffre.'
        return
      }
      if (userData.value.password !== userData.value.passwordConfirm) {
        passwordError.value = 'Les mots de passe ne correspondent pas.'
        return
      }
      try {
        await userStore.register(userData.value)
        // After successful registration, redirect to login
        router.push('/login')
      } catch (error) {
        // Error handled in store
      }
    }

    return {
      userStore,
      userData,
      passwordError,
      handleRegister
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
