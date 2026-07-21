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
import RegisterView from '@/components/views/auth/RegisterView.vue'
import ForgotPasswordView from '@/components/views/auth/ForgotPasswordView.vue'
import ResetPasswordView from '@/components/views/auth/ResetPasswordView.vue'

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
      path: '/auth',
      component: AuthLayout,
      children: [
        {
          path: 'login',
          name: 'LoginView',
          component: LoginView,
        },
        {
          path: 'register',
          name: 'RegisterView',
          component: RegisterView,
        },
        {
          path: 'forgot-password',
          name: 'forgot-password',
          component: ForgotPasswordView,
        },
        {
          path: 'reset-password',
          name: 'reset-password',
          component: ResetPasswordView,
        },
      ],
    },
  ],
})
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (
    !authStore.isAuthenticated &&
    to.path !== '/auth/login' &&
    to.path !== '/auth/register' &&
    to.path !== '/auth/forgot-password' &&
    to.path !== '/auth/reset-password'
  ) {
    return '/auth/login'
  }

  if (
    authStore.isAuthenticated &&
    (to.path === '/auth/login' ||
      to.path === '/auth/register' ||
      to.path === '/auth/forgot-password' ||
      to.path === '/auth/reset-password')
  ) {
    return '/'
  }
})
export default router
