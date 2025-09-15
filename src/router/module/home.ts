import { RouteRecordRaw } from 'vue-router'

export default {
  path: '/',
  name: 'page',
  redirect: '/home',
  component: () => import('@/layout/page.vue'),
  children: [
    {
      name: 'home.page',
      path: '/home',
      component: () => import('@/views/home/index.vue'),
    },
    {
      name: 'article',
      path: '/article/:id',
      component: () => import('@/views/article/index.vue'),
    },
    {
      name: 'userCenter',
      path: '/userCenter',
      component: () => import('@/views/userCenter/index.vue'),
    },
    {
      name: 'category',
      path: '/category',
      component: () => import('@/views/category/index.vue'),
    },
    {
      name: 'showArticleList',
      path: 'showArticleList',
      component: () => import('@/views/article/showArticleList.vue'),
    },
    {
      name: 'tag',
      path: '/tag',
      component: () => import('@/views/tag/index.vue'),
    },
    {
      name: 'message',
      path: '/message',
      component: () => import('@/views/MessageBoard/index.vue'),
    },
  ],
} as RouteRecordRaw
