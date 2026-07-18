import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import HomeView from '@/components/views/client/HomeView.vue'
import Store from '@/components/views/client/Store.vue'
import ProfileView from '@/components/views/client/ProfileView.vue'
import CartView from '@/components/views/client/CartView.vue'
import BlogDetailView from '@/components/views/client/BlogDetailView.vue'
import ProductDetailView from '@/components/views/client/ProductDetailView.vue'

import AuthLayout from '@/layouts/AuthLayout.vue'
import LoginView from '@/components/views/auth/LoginView.vue'

import { useAuthStore } from '@/modules/auth/stores/auth.store.ts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: '/store',
          name: 'store',
          component: Store,
        },
        {
          path: '/ProfileView',
          name: 'ProfileView',
          component: ProfileView,
        },
        {
          path: '/CartView',
          name: 'CartView',
          component: CartView,
        },
        {
          path: '/blog',
          name: 'BlogDetailView',
          component: BlogDetailView,
        },
        {
          path: '/ProductDetailView',
          name: 'ProductDetailView',
          component: ProductDetailView,
        },
      ],
    },
    {
      path: '/login',
      component: AuthLayout,
      children: [
        {
          path: '/',
          name: 'LoginView',
          component: LoginView,
        },
      ],
    },
  ],
})
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (!authStore.isAuthenticated && to.path !== '/login') {
    return '/login'
  }
  if (authStore.isAuthenticated && to.path === '/login') {
    return '/'
  }
})
export default router
