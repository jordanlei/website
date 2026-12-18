import { createApp } from 'vue'
import App from './app/App.vue'
import router from './router'
import './styles/index.css'
import { installFeel } from './shared/feel/feel'

const app = createApp(App)
app.use(router)
app.mount('#app')
installFeel()
