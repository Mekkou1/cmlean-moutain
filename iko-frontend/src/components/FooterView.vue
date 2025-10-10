<template>
  <footer class="footer bg-dark text-light pt-5 pb-3">
    <div class="container">
      <div class="row">

        <!-- Bloc 1 : À propos -->
        <div class="col-md-4 mb-4">
          <h5 class="text-gradient">IKO</h5>
          <p>Jus de fruits naturels, artisanaux et écoresponsables. Chaque goutte est une promesse de vitalité.</p>
        </div>

        <!-- Bloc 2 : Liens utiles -->
        <div class="col-md-4 mb-4">
          <h5>Navigation</h5>
          <ul class="list-unstyled">
            <li><router-link to="/" class="footer-link">Accueil</router-link></li>
            <li><router-link to="/products" class="footer-link">Produits</router-link></li>
            <li><router-link to="/about" class="footer-link">À propos</router-link></li>
            <li><router-link to="/contact" class="footer-link">Contact</router-link></li>
          </ul>
        </div>

        <!-- Bloc 3 : Contact & Réseaux -->
        <div class="col-md-4 mb-4">
          <h5>Contact</h5>
          <p>Email : contact@iko-fruits.com</p>
          <p>Téléphone : +225 07 08 88 88 99</p>
          <div class="social-icons mt-3">
            <a href="https://www.facebook.com/profile.php?id=100063819577337" target="_blank" rel="noopener noreferrer" class="me-3"><i class="bi bi-facebook"></i></a>
            <a href="#" class="me-3"><i class="bi bi-instagram"></i></a>
            <a href="https://wa.me/225708888899" target="_blank" rel="noopener noreferrer"><i class="bi bi-whatsapp"></i></a>
          </div>
        </div>

      </div>

      <hr class="border-light" />
      <div class="text-center small">
        © 2025 IKO. Tous droits réservés. | <router-link to="/legal" class="footer-link">Mentions légales</router-link>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
}
</script>

<style scoped>
.footer {
  background: linear-gradient(to right, #1c1c1c, #2e2e2e);
  color: #ccc;
}
.text-gradient {
  background: linear-gradient(to right, #ff8c00, #32cd32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.footer-link {
  color: #ccc;
  text-decoration: none;
  transition: color 0.3s ease;
}
.footer-link:hover {
  color: #32cd32;
}
.social-icons i {
  font-size: 1.5rem;
  color: #ccc;
  transition: color 0.3s ease;
}
.social-icons i:hover {
  color: #32cd32;
}
</style>
