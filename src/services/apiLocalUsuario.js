import axios from 'axios'


export const apiLocal = axios.create({
  baseURL: 'http://localhost:3000'
})

// Funções de Usuários
export const getUsuarios = () => apiLocal.get('/usuarios')
export const createUsuario = (usuario) => apiLocal.post('/usuarios', usuario)
export const updateUsuario = (id, usuario) => apiLocal.put(`/usuarios/${id}`, usuario)
export const deleteUsuario = (id) => apiLocal.delete(`/usuarios/${id}`)


// Posts (se quiser usar depois)
export const getPosts = () => apiLocal.get('/posts')
export const createPost = (post) => apiLocal.post('/posts', post)
export const updatePost = (id, post) => apiLocal.put(`/posts/${id}`, post)
export const deletePost = (id) => apiLocal.delete(`/posts/${id}`)

