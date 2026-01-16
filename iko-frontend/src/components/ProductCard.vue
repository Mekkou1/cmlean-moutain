<template>
  <div class="card product-card shadow-sm">
    <div class="image-container">
      <img :src="product.image" class="card-img-top" :alt="product.name" crossorigin="anonymous" />
    </div>
    <div class="card-body">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text">{{ product.description }}</p>
      <div class="d-flex justify-content-between align-items-center">
        <span class="fw-bold text-success">{{ product.price }} FCFA</span>
        <button class="btn btn-outline-success btn-sm" @click="$emit('add-to-cart', product)">Ajouter</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: Object
  }
}
</script>

<style scoped>
.product-card {
  transition: transform 0.3s ease;
}
.product-card:hover {
  transform: scale(1.02);
}
.image-container {
  width: 100%;
  height: 200px;
  overflow: hidden;
}
.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 768px) {
  .image-container {
    height: 180px;
  }
  .image-container img {
    object-fit: contain;
  }
}

@media (max-width: 576px) {
  .image-container {
    height: 160px;
  }
}
</style>
