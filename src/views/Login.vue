<template>
  <div>
    <h1>Login</h1>
    <form @submit.prevent="fazerLogin">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="senha" type="password" placeholder="Senha" />
      <button type="submit">Entrar</button>
    </form>
    <p v-if="auth.erro">{{ auth.erro }}</p>
    <p v-if="auth.token">Login realizado com sucesso!</p>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
const email = ref('')
const senha = ref('')
const auth = useAuthStore()
const router = useRouter()


function fazerLogin() {
  auth.login(email.value, senha.value)
}

watch(() => auth.token, (novoToken) => {
  if (novoToken) {
    router.push('/home')
  }else {
    router.push('/login')
  }

})

</script>

