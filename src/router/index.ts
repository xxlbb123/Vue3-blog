import { RouteRecordRaw, createRouter, createWebHistory } from 'vue-router'
import guard from './guard'
import { routes } from './routes'
const autoModuleRoute = async () => {
  const module = import.meta.glob('./module/**/*.ts')
  const routes: RouteRecordRaw[] = []
  for (const key in module) {
    const route = ((await module[key]()) as any)?.default
    routes.push(route)
  }
  return routes
}
// 自动导入定义的路由
const autoRoutes = await autoModuleRoute()
const router = createRouter({
  history: createWebHistory(),
  routes: [...autoRoutes, ...routes],
})
// 路由守卫
guard(router)
export default router
