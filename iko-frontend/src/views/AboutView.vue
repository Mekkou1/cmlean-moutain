<template>
  <section class="about-background py-5">
    <div class="container">
      <!-- Section Notre histoire -->
      <h2 class="text-gradient mb-4">Notre histoire</h2>
      <p class="lead">
        IKO est né d’une passion pour les fruits tropicaux et le savoir-faire artisanal.  
        Nous ne cultivons pas directement : nous collaborons avec des planteurs et revendeurs locaux, en valorisant leurs récoltes issues de vergers répartis sur plus de 100 hectares en Côte d’Ivoire.
      </p>
      <p class="lead mt-3">
        Nos engagements sont clairs : pas de pesticides, pas d’engrais chimiques, pas de compromis.  
        Chaque fruit est sélectionné avec soin, puis transformé dans notre atelier selon les normes HACCP, pour garantir qualité, traçabilité et impact local.
      </p>
      <p class="lead mt-3">
        Nos jus et nectars font autorité sur le marché ivoirien.  
        IKO, c’est l’alliance entre filière agricole raisonnée et design modulaire, pensée pour transmettre et inspirer.
      </p>

      <div class="row mt-5 g-4">
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-people icon-futuristic"></i>
          <h5>Filière solidaire</h5>
          <p>Approvisionnement auprès de planteurs et revendeurs locaux.</p>
          <img src="@/assets/images/filiere solidaire.jpg" alt="Filière solidaire" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-droplet icon-futuristic"></i>
          <h5>Transformation artisanale</h5>
          <p>Respect des normes HACCP, savoir-faire maîtrisé.</p>
          <img src="@/assets/images/transformation-artisanale.jpg" alt="Transformation artisanale" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-globe2 icon-futuristic"></i>
          <h5>Vision</h5>
          <p>Vers l’Afrique de l’Ouest et l’Europe.</p>
          <img src="@/assets/images/vision-export.jpg" alt="Vision export" class="feature-img" />
        </div>
      </div>

      <!-- Section Conditionnement -->
      <h2 class="text-gradient mt-5 mb-4">Conditionnement</h2>
      <p class="lead">
        Nos purs jus, nectars et cocktails sont conditionnés selon les usages :  
        en bouteilles en verre de 33 cl pour les particuliers (packs de 12 ou 24), et en bidons de 5 litres pour les professionnels.
      </p>
      <p class="lead mt-3">
        Les produits destinés aux hôtels, restaurants et embouteilleurs sont élaborés dans notre laboratoire, filtrés et stérilisés à une température contrôlée entre 70°C et 80°C.  
        Ils sont ensuite plongés dans un bain froid à 2°C, puis surgelés à –18°C pour garantir leur fraîcheur et leur stabilité.
      </p>

      <div class="row mt-4 g-4">
        <div class="col-12 col-md-4 text-center">
           <i class="bi bi-cup-straw icon-futuristic"></i>
          <h5>Particuliers</h5>
          <p>Bouteilles verre 33 cl – packs de 12 ou 24.</p>
          <img src="@/assets/images/bouteille-verre.jpg" alt="Conditionnement particulier" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-box-seam icon-futuristic"></i>
          <h5>Professionnels</h5>
          <p>Bidons 5L – hôtels, restaurants, embouteilleurs.</p>
          <img src="@/assets/images/bidon-pro.png" alt="Conditionnement professionnel" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-thermometer-snow icon-futuristic"></i>
          <h5>Stérilisation & froid</h5>
          <p>Traitement thermique, bain froid, surgélation à –18°C.</p>
          <img src="@/assets/images/sterilisation-froid.png" alt="Stérilisation agroalimentaire" class="feature-img" />
        </div>
      </div>

      <!-- Section Circuit de distribution -->
      <h2 class="text-gradient mt-5 mb-4">Notre circuit de distribution</h2>
      <p class="lead">
        Chaque bouteille IKO commence son voyage dans notre atelier de transformation à Abidjan, où les fruits sont pressés, filtrés et embouteillés avec soin.  
        Aujourd’hui, nous distribuons exclusivement en Côte d’Ivoire, dans les supermarchés du groupe <strong>Prosuma</strong>, les épiceries fines, les cafés bio et les hôtels engagés.
      </p>
      <p class="lead mt-3">
        Demain, nous visons plus loin : l’Afrique de l’Ouest, l’Europe, et tous les territoires où le goût authentique et l’engagement artisanal ont leur place.
      </p>

      <div class="row mt-4 g-4">
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-gear icon-futuristic"></i>
          <h5>Usine</h5>
          <p>Pressage, filtration, embouteillage.</p>
          <img src="@/assets/images/usine-transformation.png" alt="Usine agroalimentaire" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-truck icon-futuristic"></i>
          <h5>Logistique</h5>
          <p>Traçabilité, chaîne froide, livraison locale.</p>
          <img src="@/assets/images/logistique-froid.png" alt="Logistique chaîne froide" class="feature-img" />
        </div>
        <div class="col-12 col-md-4 text-center">
          <i class="bi bi-shop icon-futuristic"></i>
          <h5>Clients</h5>
          <p>Prosuma, hôtels, cafés, épiceries fines.</p>
          <img src="@/assets/images/Prosuma.jpg" alt="Logo Prosuma" class="feature-img" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'StoryView'
}
</script>

<style scoped>
/*.about-background {
  background-image: url('@/assets/images/cadre.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  z-index: 1;
}*/

.about-background::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.85);
  z-index: 1;
}

.about-background .container {
  position: relative;
  z-index: 2;
}

.text-gradient {
  background: linear-gradient(to right, #ff8c00, #32cd32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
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

p.lead {
  font-size: 1.2rem;
  color: #444;
}

section {
  padding-top: 3rem;
  padding-bottom: 3rem;
}
</style>
