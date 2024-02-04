import { createApp } from 'vue'
import './assets/style.css'

import 'animate.css'
import App from './App.vue'
import router from './router'
// svg图标注册
import 'virtual:svg-icons-register'
import { setupPlugin } from './plugin'
const app = createApp(App)

const bootstrap = async () => {
  setupPlugin(app)
  app.use(router)
  await router.isReady()
  app.mount('#app')
}
bootstrap()
