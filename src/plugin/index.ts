import { App } from 'vue'
import { setuptailWindCSS } from './tailwindcss'
import { setupElementPlus, setupElementPlusIcon } from './ElementPlus'
import { setupFont } from './font'
import { setupPinia } from './Pinia'
export const setupPlugin = (app: App) => {
  setuptailWindCSS()
  setupFont(app)
  setupElementPlus(app)
  setupElementPlusIcon(app)
  setupPinia(app)
}
