<template>
  <nav>
    <router-link v-if="auth.token" to="/home">Home |</router-link> 
    <router-link v-if="auth.token" to="/usuarios">Usuarios |</router-link>
    <router-link v-if="auth.token" to="/posts">Posts |</router-link> 
    <router-link v-if="auth.token" to="/sobre">Sobre |</router-link> 
    <router-link v-if="auth.token" to="/clima">Clima |</router-link>  

    <button v-if="auth.token" @click="auth.logout">Logout</button>

  </nav>
  
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()

function fazerLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
nav {
  margin-bottom: 20px;
}
router-link {
  margin: 0 10px;
}
</style>
