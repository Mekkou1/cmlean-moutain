<template>
  <div class="cart-item d-flex justify-content-between align-items-center py-2 border-bottom">
    <div>
      <h6>{{ item.name }}</h6>
      <small>{{ item.quantity }} x {{ item.price }} FCFA</small>
    </div>
    <div class="d-flex align-items-center">
      <button class="btn btn-sm btn-outline-secondary me-2" @click="decreaseQuantity">-</button>
      <input
        type="number"
        class="form-control form-control-sm text-center"
        style="width: 60px;"
        :value="item.quantity"
        @input="updateQuantity"
        min="1"
      />
      <button class="btn btn-sm btn-outline-secondary ms-2" @click="increaseQuantity">+</button>
      <button class="btn btn-sm btn-danger ms-2" @click="$emit('remove', item.id)">Supprimer</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CartItem',
  props: {
    item: Object
  },
  methods: {
    increaseQuantity() {
      const newQuantity = this.item.quantity + 1
      this.$emit('update-quantity', this.item.id, newQuantity)
    },
    decreaseQuantity() {
      if (this.item.quantity > 1) {
        const newQuantity = this.item.quantity - 1
        this.$emit('update-quantity', this.item.id, newQuantity)
      }
    },
    updateQuantity(event) {
      const newQuantity = parseInt(event.target.value, 10)
      if (newQuantity >= 1) {
        this.$emit('update-quantity', this.item.id, newQuantity)
      }
    }
  }
}
</script>
