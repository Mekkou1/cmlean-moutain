<template>
  <!-- Section HERO avec fond image et overlay -->
  <section class="hero d-flex align-items-center justify-content-center text-center">
    <div class="overlay"></div>
    <div class="container position-relative">
      <h1 class="display-4 fw-bold text-gradient soft-futuristic">IKO – Artisant créateur de jus de fruits</h1>
      <p class="lead mt-3">L’essence du fruit, capturée dans chaque goutte.</p>
      <router-link to="/products" class="btn btn-outline-light btn-lg mt-4">Découvrir nos jus</router-link>
    </div>
  </section>

  <!-- Section FEATURES -->
  <section class="features py-5">
    <div class="container">
      <div class="row g-4 text-center">
        <div class="col-12 col-md-4">
          <i class="bi bi-droplet-half icon-futuristic"></i>
          <h5>100% Naturel</h5>
          <p>Sans sucre ajouté, sans conservateur, juste le fruit.</p>
          <img src="@/assets/images/naturel.png" alt="Illustration jus naturel" class="feature-img" />
        </div>
        <div class="col-12 col-md-4">
          <i class="bi bi-recycle icon-futuristic"></i>
          <h5>Écoresponsable</h5>
          <p>Emballages recyclables et production locale.</p>
          <img src="@/assets/images/ecoresponsable.png" alt="Illustration écoresponsable" class="feature-img" />
        </div>
        <div class="col-12 col-md-4">
          <i class="bi bi-lightning-charge icon-futuristic"></i>
          <h5>Énergisant</h5>
          <p>Des jus qui boostent naturellement votre vitalité.</p>
          <img src="@/assets/images/energie.jpg" alt="Illustration énergie naturelle" class="feature-img" />
        </div>
      </div>
    </div>
  </section>

  <!-- Section CTA -->
  <section class="cta text-center py-5 bg-gradient">
    <div class="container">
      <h2 class="fw-bold text-white">Rejoignez le mouvement IKO</h2>
      <p class="text-light">Commandez, partagez, inspirez.</p>
      <div v-if="canInstall" class="pwa-install-cta mb-3">
        <button @click="installPWA" class="btn btn-warning btn-lg">
          <i class="bi bi-download me-2"></i>
          Installez IKO sur votre téléphone ou ordinateur pour rester connecté à nos jus naturels !
        </button>
      </div>
      <router-link to="/contact" class="btn btn-light btn-lg mt-3">Nous contacter</router-link>
    </div>
  </section>
</template>

<script>
import { usePWAInstall } from '@/composables/usePWAInstall.js'

export default {
  name: 'HomeView',
  setup() {
    const { canInstall, installPWA } = usePWAInstall()

    return {
      canInstall,
      installPWA
    }
  }
}
</script>

<style scoped>
/* HERO avec image + overlay */
.hero {
  position: relative;
  min-height: 60vh;
  padding: 4rem 1rem;
  background-image: url('@/assets/images/iko-celebration.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #fff;
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(50, 205, 50, 0.6), rgba(255, 140, 0, 0.6));
  z-index: 1;
}

.container {
  z-index: 2;
}

.text-gradient {
  background: linear-gradient(to right, #ff8c00, #32cd32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Animation douce et futuriste */
@keyframes softFadeUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
    filter: blur(4px);
  }
  50% {
    opacity: 0.5;
    transform: translateY(10px);
    filter: blur(2px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

.soft-futuristic {
  display: inline-block;
  animation: softFadeUp 1.8s ease-out forwards;
}

.icon-futuristic {
  font-size: 3rem;
  color: #32cd32;
  margin-bottom: 1rem;
}

.feature-img {
  width: 100%;
  max-width: 120px;
  height: auto;
  object-fit: contain;
  margin-top: 1rem;
}

.bg-gradient {
  background: linear-gradient(135deg, #32cd32, #ff8c00);
}

.features,
.cta {
  padding-top: 3rem;
  padding-bottom: 3rem;
}
</style>
