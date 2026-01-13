<template>
  <div class="weather-card">
    <!-- Loading -->
    <p v-if="loading">⏳ Carregando dados do clima...</p>

    <!-- Erro -->
    <p v-else-if="erro" style="color: red;">❌ {{ erro }}</p>

    <!-- Sucesso -->
    <div v-else>
      <h2>{{ clima.name }}</h2>
      <p>🌡️ Temperatura: {{ temperatura }} °C</p>
      <p>☁️ Condição: {{ clima.weather[0].description }}</p>
      <img 
        :src="`https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`" 
        alt="Ícone do clima" 
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// recebendo props do componente pai (Clima.vue)
const props = defineProps({
  clima: Object,
  loading: Boolean,
  erro: String
})

// converte Kelvin → Celsius
const temperatura = computed(() => {
  if (props.clima && props.clima.main) {
    return (props.clima.main.temp - 273.15).toFixed(1)
  }
  return null
})
</script>

<style scoped>
.weather-card {
  border: 1px solid #ccc;
  padding: 15px;
  margin: 10px;
  border-radius: 8px;
  text-align: center;
  background: #3b6e9b;
}
.weather-card img {
  width: 80px;
  height: 80px;
}
</style>

