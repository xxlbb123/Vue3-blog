import { App } from 'vue'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/src/var.scss'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
export const setupElementPlusIcon = (app: App) => {
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }
}
export const setupElementPlus = (app: App) => {
  app.use(ElementPlus)
}
