import { RouteRecordRaw } from 'vue-router'
export default {
  name: 'auth',
  path: '/auth',
  component: () => import('@/layout/auth.vue'),
  redirect: { name: 'auth.login' },
  children: [
    {
      path: 'login',
      component: () => import('@/views/auth/login.vue'),
      meta: { auth: true },
      name: 'auth.login',
    },
    {
      path: 'register',
      name: 'auth.register',
      component: () => import('@/views/auth/register.vue'),
    },
  ],
} as RouteRecordRaw
