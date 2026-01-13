<template>
  <div>
    <h1 >Usuários</h1>

    <!-- Mensagens de feedback -->
    <p v-if="mensagemSucesso" class="sucesso">{{ mensagemSucesso }}</p>
    <p v-if="mensagemErro" class="erro">{{ mensagemErro }}</p>

    <!-- Formulário único -->
    <form @submit.prevent="salvarUsuario">
      <input v-model="nome" placeholder="Nome" />
      <input v-model="email" placeholder="Email" />
      <button type="submit">
        {{ modoEdicao ? 'Salvar alterações' : 'Adicionar usuário' }}
      </button>
      <button v-if="modoEdicao" type="button" @click="cancelarEdicao">
        Cancelar
      </button>
    </form>

    <!-- Lista de usuários -->
    <ul>
      <li v-for="usuario in usuarios" :key="usuario.id">
        {{ usuario.nome }} - {{ usuario.email }}
        <button @click="editarUsuario(usuario)">Editar</button>
        <button @click="removerUsuario(usuario.id)">Excluir</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from '../services/apiLocalUsuario'

const usuarios = ref([])
const nome = ref('')
const email = ref('')
const modoEdicao = ref(false)
const usuarioEditando = ref(null)

// Feedback
const mensagemSucesso = ref('')
const mensagemErro = ref('')

// Função auxiliar para mostrar mensagens temporárias
function mostrarMensagem(tipo, texto) {
  if (tipo === 'sucesso') {
    mensagemSucesso.value = texto
    setTimeout(() => (mensagemSucesso.value = ''), 3000)
  } else {
    mensagemErro.value = texto
    setTimeout(() => (mensagemErro.value = ''), 3000)
  }
}

// Carregar usuários
onMounted(async () => {
  try {
    const resposta = await getUsuarios()
    usuarios.value = resposta.data
  } catch {
    mostrarMensagem('erro', 'Erro ao carregar usuários.')
  }
})

// Salvar (criar ou editar)
async function salvarUsuario() {
  try {
    if (modoEdicao.value) {
      const resposta = await updateUsuario(usuarioEditando.value.id, {
        nome: nome.value,
        email: email.value
      })
      const index = usuarios.value.findIndex(u => u.id === usuarioEditando.value.id)
      usuarios.value[index] = resposta.data
      mostrarMensagem('sucesso', 'Usuário atualizado com sucesso!')
      cancelarEdicao()
    } else {
      const resposta = await createUsuario({ nome: nome.value, email: email.value })
      usuarios.value.push(resposta.data)
      mostrarMensagem('sucesso', 'Usuário criado com sucesso!')
      nome.value = ''
      email.value = ''
    }
  } catch {
    mostrarMensagem('erro', 'Erro ao salvar usuário.')
  }
}

// Editar usuário
function editarUsuario(usuario) {
  nome.value = usuario.nome
  email.value = usuario.email
  usuarioEditando.value = usuario
  modoEdicao.value = true
}

// Cancelar edição
function cancelarEdicao() {
  nome.value = ''
  email.value = ''
  usuarioEditando.value = null
  modoEdicao.value = false
}

// Remover usuário
async function removerUsuario(id) {
  try {
    await deleteUsuario(id)
    usuarios.value = usuarios.value.filter(u => u.id !== id)
    mostrarMensagem('sucesso', 'Usuário removido com sucesso!')
  } catch {
    mostrarMensagem('erro', 'Erro ao remover usuário.')
  }
}
</script>

<style scoped>
.sucesso {
  color: green;
  font-weight: bold;
}
.erro {
  color: red;
  font-weight: bold;
}
</style>



