import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'

import HomeView       from '@/views/HomeView.vue'
import LoginView      from '@/views/LoginView.vue'
import RegisterView   from '@/views/RegisterView.vue'
import FavoritesView  from '@/views/FavoritesView.vue'
import ProfileView    from '@/views/ProfileView.vue'

const routes = [
  { path: '/',          name: 'Home',      component: HomeView },
  { path: '/login',     name: 'Login',     component: LoginView },
  { path: '/registro',  name: 'Register',  component: RegisterView },
  { path: '/favoritos', name: 'Favorites', component: FavoritesView, meta: { requiresAuth: true } },
  { path: '/perfil',    name: 'Profile',   component: ProfileView,   meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const ok = store.getters['auth/isAuthenticated']
  if (to.meta.requiresAuth && !ok) next({ name: 'Login', query: { redirect: to.fullPath } })
  else if ((to.name === 'Login' || to.name === 'Register') && ok) next({ name: 'Home' })
  else next()
})

export default router
