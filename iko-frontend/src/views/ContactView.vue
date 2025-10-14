<template>
  <section class="contact-section py-5">
    <div class="container">
      <h2 class="text-gradient mb-4 text-center">Contactez-nous</h2>
      <div class="row g-4 align-items-start">
        <!-- Colonne gauche avec image et texte -->
        <div class="col-12 col-md-5 text-center">
          <img src="@/assets/images/iko2.jpg" alt="Boisson IKO" class="contact-img mb-3" />
          <p class="thank-you-text">Merci de votre visite<br />À bientôt 🌿</p>
        </div>

        <!-- Colonne droite avec formulaire -->
        <div class="col-12 col-md-7">
          <!-- Message de succès -->
          <div v-if="successMessage" class="alert alert-success alert-dismissible fade show" role="alert">
            {{ successMessage }}
            <button type="button" class="btn-close" @click="successMessage = ''"></button>
          </div>

          <!-- Message d'erreur -->
          <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
            {{ errorMessage }}
            <button type="button" class="btn-close" @click="errorMessage = ''"></button>
          </div>

          <form @submit.prevent="submitForm" class="row g-3">
            <div class="col-md-6">
              <input
                v-model="form.name"
                type="text"
                class="form-control"
                placeholder="Votre nom"
                :class="{ 'is-invalid': errors.name }"
                required
              />
              <div v-if="errors.name" class="invalid-feedback">{{ errors.name }}</div>
            </div>
            <div class="col-md-6">
              <input
                v-model="form.email"
                type="email"
                class="form-control"
                placeholder="Votre email"
                :class="{ 'is-invalid': errors.email }"
                required
              />
              <div v-if="errors.email" class="invalid-feedback">{{ errors.email }}</div>
            </div>
            <div class="col-12">
              <textarea
                v-model="form.message"
                class="form-control"
                rows="5"
                placeholder="Votre message"
                :class="{ 'is-invalid': errors.message }"
                required
              ></textarea>
              <div v-if="errors.message" class="invalid-feedback">{{ errors.message }}</div>
            </div>
            <div class="col-12 text-end">
              <button
                type="submit"
                class="btn btn-success"
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2" role="status"></span>
                {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { ref, reactive } from 'vue'
import api from '../services/api.js'

export default {
  name: 'ContactView',
  setup() {
    const form = reactive({
      name: '',
      email: '',
      message: ''
    })

    const errors = reactive({
      name: '',
      email: '',
      message: ''
    })

    const isSubmitting = ref(false)
    const successMessage = ref('')
    const errorMessage = ref('')

    const validateForm = () => {
      // Reset errors
      Object.keys(errors).forEach(key => {
        errors[key] = ''
      })

      let isValid = true

      // Validation du nom
      if (!form.name.trim()) {
        errors.name = 'Le nom est requis'
        isValid = false
      } else if (form.name.trim().length < 2) {
        errors.name = 'Le nom doit contenir au moins 2 caractères'
        isValid = false
      }

      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!form.email.trim()) {
        errors.email = 'L\'email est requis'
        isValid = false
      } else if (!emailRegex.test(form.email)) {
        errors.email = 'Adresse email invalide'
        isValid = false
      }

      // Validation du message
      if (!form.message.trim()) {
        errors.message = 'Le message est requis'
        isValid = false
      } else if (form.message.trim().length < 10) {
        errors.message = 'Le message doit contenir au moins 10 caractères'
        isValid = false
      }

      return isValid
    }

    const submitForm = async () => {
      if (!validateForm()) {
        return
      }

      isSubmitting.value = true
      successMessage.value = ''
      errorMessage.value = ''

      try {
        const response = await api.post('/messages', {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          message: form.message.trim()
        })

        successMessage.value = 'Message envoyé avec succès ! Nous vous répondrons bientôt.'

        // Reset form
        form.name = ''
        form.email = ''
        form.message = ''

      } catch (error) {
        console.error('Erreur lors de l\'envoi du message:', error)

        if (error.response?.data?.error) {
          errorMessage.value = error.response.data.error
        } else if (error.response?.status === 429) {
          errorMessage.value = 'Trop de messages envoyés. Veuillez réessayer plus tard.'
        } else {
          errorMessage.value = 'Erreur lors de l\'envoi du message. Veuillez réessayer.'
        }
      } finally {
        isSubmitting.value = false
      }
    }

    return {
      form,
      errors,
      isSubmitting,
      successMessage,
      errorMessage,
      submitForm
    }
  }
}
</script>

<style scoped>
.contact-section {
  background-color: #fdfdfd;
}

.text-gradient {
  background: linear-gradient(to right, #32cd32, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.contact-img {
  width: 100%;
  max-width: 300px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.thank-you-text {
  font-size: 1.2rem;
  font-weight: 500;
  color: #32cd32;
  text-shadow: 0 1px 1px rgba(255, 140, 0, 0.3);
  line-height: 1.4;
}
</style>
