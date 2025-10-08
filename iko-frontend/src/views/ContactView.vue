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
          <form class="row g-3">
            <div class="col-md-6">
              <input type="text" class="form-control" placeholder="Votre nom" required />
            </div>
            <div class="col-md-6">
              <input type="email" class="form-control" placeholder="Votre email" required />
            </div>
            <div class="col-12">
              <textarea class="form-control" rows="5" placeholder="Votre message" required></textarea>
            </div>
            <div class="col-12 text-end">
              <button class="btn btn-success">Envoyer</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import HeaderView from '../components/HeaderView.vue'
import FooterView from '../components/FooterView.vue'

export default {
  name: 'ContactView',
  components: { HeaderView, FooterView }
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
