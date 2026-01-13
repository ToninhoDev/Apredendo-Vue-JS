<template>
  <div class="card">
    <h3>{{ nome }}</h3>
    <p>Idade: {{ idade }}</p>
    <button @click="$emit('remover')">Remover</button>
  </div>
</template>

<script setup>
defineProps({
  nome: String,
  idade: Number
})
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 5px;
  border-radius: 5px;
}
</style>
