import { RouteRecordRaw } from 'vue-router'

export default {
  name: 'editor',
  path: '/editor',
  redirect: {
    name: 'editor.new',
  },
  component: () => import('@/layout/editor.vue'),
  children: [
    {
      path: 'drafts/:id',
      name: 'editor.drafts',
      component: () => import('@/views/editor/index.vue'),
    },
    {
      path: 'drafts/new',
      name: 'editor.new',
      component: () => import('@/views/editor/index.vue'),
    },
  ],
} as RouteRecordRaw
