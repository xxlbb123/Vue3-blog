import { RouteRecordRaw } from 'vue-router'
// // 基本路由定义
export const routes: RouteRecordRaw[] = [
  {
    path: '/:pathMatch(.*)',
    //访问主页的时候 重定向到index页面
    redirect: '/404',
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/NotFound/index.vue'),
  },
]
