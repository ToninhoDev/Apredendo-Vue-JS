<template>
  <div>
    <h1>Consulta de Clima</h1>
    <form @submit.prevent="buscarClima">
      <input v-model="cidade" placeholder="Digite a cidade" />
      <button type="submit">Buscar</button>
    </form>

    <!-- Loading -->
    <p v-if="loading">⏳ Carregando dados...</p>

    <!-- Erro -->
    <p v-if="erro" style="color: red;">❌ {{ erro }}</p>

    <!-- Sucesso -->
    <WeatherCard v-if="clima" :clima="clima" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import WeatherCard from '../components/WeatherCard.vue'

const cidade = ref('')
const clima = ref(null)
const loading = ref(false)
const erro = ref(null)

async function buscarClima() {
  loading.value = true
  erro.value = null
  clima.value = null

  try {
    const apiKey = '93c8ec285d57b0a22db890e05ebec86e' // substitua pela sua chave
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade.value}&appid=${apiKey}&lang=pt_br`
    const resposta = await axios.get(url)
    clima.value = resposta.data
  } catch (e) {
    erro.value = 'Cidade não encontrada ou erro na API.'
  } finally {
    loading.value = false
  }
}
</script>


