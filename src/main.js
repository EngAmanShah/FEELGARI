import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // <-- IMPORT THE ROUTER
import '@fortawesome/fontawesome-free/css/all.css'

const app = createApp(App)

app.use(router) // <-- TELL VUE TO USE THE ROUTER

app.mount('#app')