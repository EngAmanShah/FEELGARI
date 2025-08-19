import { createRouter, createWebHistory } from 'vue-router'

// Use the new, correct filename
import HomeView from '../views/HomeView.vue'
import ServicesView from '../views/ServicesView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    // Use the new component name here too
    component: HomeView
  },
  {
    path: '/ar/services/:serviceId',
    name: 'ServiceDetail',
    component: ServicesView,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router