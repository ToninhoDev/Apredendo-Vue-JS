import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    usuario: localStorage.getItem('usuario') ? JSON.parse(localStorage.getItem('usuario')) : null,
    erro: null
  }),
  actions: {
    async login(email, senha) {
      // Simulação de login local
      if (email === "teste@teste.com" && senha === "1234") {
        this.token = "fake-jwt-token"
        this.usuario = { email }
        this.erro = null

        // persistência
        localStorage.setItem("token", this.token)
        localStorage.setItem("usuario", JSON.stringify(this.usuario))
      } else {
        this.erro = "Credenciais inválidas"
      }
    },
    logout() {
      this.token = null
      this.usuario = null
      localStorage.removeItem('token')
      localStorage.removeItem('usuario')
}
  }
})