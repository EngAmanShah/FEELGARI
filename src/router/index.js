import { createRouter, createWebHistory } from 'vue-router'

// --- STEP 1: VERIFY ALL THESE IMPORTS ---
// Make sure a .vue file exists for each of these in your /src/views/ folder
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import AllServicesView from '../views/AllServicesView.vue'
import ServicesView from '../views/ServicesView.vue' // The detail page
import FitoutProjectsView from '../views/FitoutProjectsView.vue'
import InteriorProjectsView from '../views/InteriorProjectsView.vue'
import BlogView from '../views/BlogView.vue'
import ContactView from '../views/ContactView.vue'


const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/about-us', name: 'About', component: AboutView },
  { path: '/services', name: 'AllServices', component: AllServicesView },
  { path: '/fitout-projects', name: 'FitoutProjects', component: FitoutProjectsView },
  { path: '/interior-projects', name: 'InteriorProjects', component: InteriorProjectsView },
  { path: '/blog', name: 'Blog', component: BlogView },
  { path: '/contact-us', name: 'Contact', component: ContactView },
  
  // This must be LAST or near the end. It's a "catch-all" for any service detail.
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