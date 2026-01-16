<template>
  <section class="legal-section py-5">
    <div class="container">
      <h1 class="text-gradient mb-4">Mentions légales</h1>

      <h5>1. Éditeur du site</h5>
      <p>
        Le site <strong>IKO</strong> est édité par :<br />
        <strong>IKO SARL</strong><br />
        Siège social : Abidjan, Côte d’Ivoire<br />
        Numéro RCCM : CI-GRDBSM-2021-B-235<br />
        Capital social : 1 000 000 FCFA<br />
        Email : jusikoinfos@gmail.com<br />
        Téléphone : +225 07 08 88 88 99
      </p>

      <h5 class="mt-4">2. Hébergement</h5>
      <p>
        Le site est hébergé par :<br />
        <strong>Netlify Inc.</strong><br />
        Adresse : 2325 3rd Street, Suite 215, San Francisco, CA 94107, USA<br />
        Site : www.netlify.com
      </p>

      <h5 class="mt-4">3. Conception et développement</h5>
      <p>
        Site conçu et développé par <strong>Techartisan</strong><br />
        Email : derection.techartisan@gmail.com<br />
        Téléphone : +225 07 07 88 63 30 / 07 13 89 47 07 / 01 53 60 72 34 
        Tous droits réservés © 2025
      </p>

      <h5 class="mt-4">4. Propriété intellectuelle</h5>
      <p>
        Tous les contenus présents sur le site (textes, images, vidéos, logos, marques) sont la propriété exclusive de IKO SARL ou de ses partenaires.  
        Toute reproduction, distribution ou utilisation sans autorisation écrite est strictement interdite.
      </p>

      <h5 class="mt-4">5. Protection des données personnelles</h5>
      <p>
        Conformément à la loi ivoirienne n° 2013-450 relative à la protection des données à caractère personnel et au Règlement Général sur la Protection des Données (RGPD),  
        les informations collectées via les formulaires sont utilisées uniquement pour répondre aux demandes et améliorer nos services.
      </p>
      <p>
        Vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression de vos données.  
        Pour exercer ces droits, contactez-nous à : <strong>jusikoinfos@gmail.com</strong>
      </p>

      <h5 class="mt-4">6. Cookies</h5>
      <p>
        Le site utilise des cookies pour améliorer l’expérience utilisateur et analyser le trafic.  
        Vous pouvez configurer votre navigateur pour refuser les cookies ou être informé de leur utilisation.
      </p>

      <h5 class="mt-4">7. Responsabilité</h5>
      <p>
        IKO SARL s’efforce de fournir des informations fiables et à jour.  
        Toutefois, elle ne saurait être tenue responsable des erreurs, omissions ou indisponibilités temporaires du site.
      </p>

      <h5 class="mt-4">8. Droit applicable</h5>
      <p>
        Les présentes mentions légales sont régies par le droit ivoirien.  
        En cas de litige, les tribunaux d’Abidjan seront seuls compétents.
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'LegalView'
}
</script>

<style scoped>
.legal-section {
  background-color: #fdfdfd;
  padding-top: 3rem;
  padding-bottom: 3rem;
}

.text-gradient {
  background: linear-gradient(to right, #32cd32, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

h5 {
  font-weight: 600;
  color: #32cd32;
  margin-top: 2rem;
}

p {
  font-size: 1rem;
  color: #444;
  line-height: 1.6;
}
</style>
