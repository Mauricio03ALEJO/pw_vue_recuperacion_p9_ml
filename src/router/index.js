import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/pacientes',
      name: 'Pacientes',
      meta: { requiresAuth: true },
      component: () => import('../views/PacientesView.vue')
    },
    {
      path: '/login',
      name: 'Login',
      meta: { requiresAuth: false },
      component: () => import('../views/LoginView.vue')
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const vencimiento = localStorage.getItem('vencimiento')
  const ahora = Date.now()

  if (to.meta.requiresAuth) {
    if (!token || !vencimiento || ahora > Number(vencimiento) * 1000) {
      localStorage.removeItem('token')
      localStorage.removeItem('rol')
      localStorage.removeItem('vencimiento')
      next({ name: 'Login' })
      return
    }
  }
  next()
})

export default router
