import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import HomeView from '@/components/views/client/HomeView.vue'
import Store from '@/components/views/client/Store.vue'
import ProfileView from '@/components/views/client/ProfileView.vue'
import CartView from '@/components/views/client/CartView.vue'
import BlogListView from '@/components/views/client/BlogListView.vue'
import BlogDetailView from '@/components/views/client/BlogDetailView.vue'
import ProductDetailView from '@/components/views/client/ProductDetailView.vue'
import CheckoutView from '@/components/views/client/CheckoutView.vue'
import OrderSuccessView from '@/components/views/client/OrderSuccessView.vue'

import AuthLayout from '@/layouts/AuthLayout.vue'
import LoginView from '@/components/views/auth/LoginView.vue'
import RegisterView from '@/components/views/auth/RegisterView.vue'
import ForgotPasswordView from '@/components/views/auth/ForgotPasswordView.vue'
import ResetPasswordView from '@/components/views/auth/ResetPasswordView.vue'

import AdminLayout from '@/layouts/AdminLayout.vue'
import DashboardView from '@/components/views/admin/DashboardView.vue'
import ProductManagerView from '@/components/views/admin/ProductManagerView.vue'
import ProductFormView from '@/components/views/admin/ProductFormView.vue'
import OrderManagerView from '@/components/views/admin/OrderManagerView.vue'
import OrderDetailView from '@/components/views/admin/OrderDetailView.vue'
import CategoryManagerView from '@/components/views/admin/CategoryManagerView.vue'
import BlogManagerView from '@/components/views/admin/BlogManagerView.vue'
import BlogFormView from '@/components/views/admin/BlogFormView.vue'
import UserManagerView from '@/components/views/admin/UserManagerView.vue'
import CouponManagerView from '@/components/views/admin/CouponManagerView.vue'
import CouponFormView from '@/components/views/admin/CouponFormView.vue'
import ReviewManagerView from '@/components/views/admin/ReviewManagerView.vue'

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
          path: '/profile',
          name: 'ProfileView',
          component: ProfileView,
          alias: '/ProfileView'
        },
        {
          path: '/cart',
          name: 'CartView',
          component: CartView,
          alias: '/CartView'
        },
        {
          path: '/checkout',
          name: 'CheckoutView',
          component: CheckoutView,
        },
        {
          path: '/order-success',
          name: 'OrderSuccessView',
          component: OrderSuccessView,
        },
        {
          path: '/blog',
          name: 'BlogListView',
          component: BlogListView,
        },
        {
          path: '/blog/:slug',
          name: 'BlogDetailView',
          component: BlogDetailView,
        },
        {
          path: '/product/:slug',
          name: 'ProductDetailView',
          component: ProductDetailView,
          alias: '/ProductDetailView'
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
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        {
          path: '',
          redirect: '/admin/dashboard'
        },
        {
          path: 'dashboard',
          name: 'AdminDashboard',
          component: DashboardView,
        },
        {
          path: 'products',
          name: 'AdminProducts',
          component: ProductManagerView,
        },
        {
          path: 'products/create',
          name: 'AdminProductCreate',
          component: ProductFormView,
        },
        {
          path: 'orders',
          name: 'AdminOrders',
          component: OrderManagerView,
        },
        {
          path: 'orders/:id',
          name: 'AdminOrderDetail',
          component: OrderDetailView,
        },
        {
          path: 'categories',
          name: 'AdminCategories',
          component: CategoryManagerView,
        },
        {
          path: 'blog',
          name: 'AdminBlog',
          component: BlogManagerView,
        },
        {
          path: 'blog/create',
          name: 'AdminBlogCreate',
          component: BlogFormView,
        },
        {
          path: 'users',
          name: 'AdminUsers',
          component: UserManagerView,
        },
        {
          path: 'coupons',
          name: 'AdminCoupons',
          component: CouponManagerView,
        },
        {
          path: 'coupons/create',
          name: 'AdminCouponCreate',
          component: CouponFormView,
        },
        {
          path: 'reviews',
          name: 'AdminReviews',
          component: ReviewManagerView,
        },
      ]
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
