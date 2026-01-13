import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Usuarios from '../views/Usuarios.vue'
import Posts from '../views/Posts.vue'
import { useAuthStore } from '../stores/auth'


function isAuthenticated() {
  return !!localStorage.getItem('token')
}

const routes = [
  { path: '/', redirect: '/login'},
  { path: '/login', component: () => import('../views/Login.vue') },
  { path: '/home', component: () => import('../views/Home.vue'), meta: { requiresAuth: true }},
  { path: '/usuarios', component: () => import('../views/Usuarios.vue'), meta: { requiresAuth: true }},
  { path: '/posts', component: () => import('../views/Posts.vue'), meta: { requiresAuth: true } },
  { path: '/sobre', component: () => import('../views/Sobre.vue'), meta: { requiresAuth: true } },
  { path: '/clima', component: () => import('../views/Clima.vue'), meta: { requiresAuth: true }  },
  
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.token) {
    next('/login')
  } else if (to.path === '/login' && auth.token) {
    next('/login')
  } else {
    next()

  }
})



export default router
