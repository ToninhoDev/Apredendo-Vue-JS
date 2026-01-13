<template>
  <div>
    <h1>Posts</h1>

    <!-- Mensagens de feedback -->
    <p v-if="mensagemSucesso" class="sucesso">{{ mensagemSucesso }}</p>
    <p v-if="mensagemErro" class="erro">{{ mensagemErro }}</p>

    <!-- Formulário único -->
    <form @submit.prevent="salvarPost">
      <input v-model="titulo" placeholder="Título" />
      <textarea v-model="conteudo" placeholder="Conteúdo"></textarea>
      <button type="submit">
        {{ modoEdicao ? 'Salvar alterações' : 'Adicionar post' }}
      </button>
      <button v-if="modoEdicao" type="button" @click="cancelarEdicao">
        Cancelar
      </button>
    </form>

    <!-- Lista de posts -->
    <ul>
      <li v-for="post in posts" :key="post.id">
        <h3>{{ post.titulo }}</h3>
        <p>{{ post.conteudo }}</p>
        <button @click="editarPost(post)">Editar</button>
        <button @click="removerPost(post.id)">Excluir</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPosts, createPost, updatePost, deletePost } from '../services/apiLocalUsuario'

const posts = ref([])
const titulo = ref('')
const conteudo = ref('')
const modoEdicao = ref(false)
const postEditando = ref(null)

// Feedback
const mensagemSucesso = ref('')
const mensagemErro = ref('')

function mostrarMensagem(tipo, texto) {
  if (tipo === 'sucesso') {
    mensagemSucesso.value = texto
    setTimeout(() => (mensagemSucesso.value = ''), 3000)
  } else {
    mensagemErro.value = texto
    setTimeout(() => (mensagemErro.value = ''), 3000)
  }
}

// Carregar posts
onMounted(async () => {
  try {
    const resposta = await getPosts()
    posts.value = resposta.data
  } catch {
    mostrarMensagem('erro', 'Erro ao carregar posts.')
  }
})

// Salvar (criar ou editar)
async function salvarPost() {
  try {
    if (modoEdicao.value) {
      const resposta = await updatePost(postEditando.value.id, {
        titulo: titulo.value,
        conteudo: conteudo.value
      })
      const index = posts.value.findIndex(p => p.id === postEditando.value.id)
      posts.value[index] = resposta.data
      mostrarMensagem('sucesso', 'Post atualizado com sucesso!')
      cancelarEdicao()
    } else {
      const resposta = await createPost({ titulo: titulo.value, conteudo: conteudo.value })
      posts.value.push(resposta.data)
      mostrarMensagem('sucesso', 'Post criado com sucesso!')
      titulo.value = ''
      conteudo.value = ''
    }
  } catch {
    mostrarMensagem('erro', 'Erro ao salvar post.')
  }
}

// Editar post
function editarPost(post) {
  titulo.value = post.titulo
  conteudo.value = post.conteudo
  postEditando.value = post
  modoEdicao.value = true
}

// Cancelar edição
function cancelarEdicao() {
  titulo.value = ''
  conteudo.value = ''
  postEditando.value = null
  modoEdicao.value = false
}

// Remover post
async function removerPost(id) {
  try {
    await deletePost(id)
    posts.value = posts.value.filter(p => p.id !== id)
    mostrarMensagem('sucesso', 'Post removido com sucesso!')
  } catch {
    mostrarMensagem('erro', 'Erro ao remover post.')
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

