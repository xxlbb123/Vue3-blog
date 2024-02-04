import { createPinia } from 'pinia'
import { App } from 'vue'
import piniaPluginPersist from 'pinia-plugin-persist'
export const setupPinia = (app: App) => {
  app.use(createPinia().use(piniaPluginPersist))
}
