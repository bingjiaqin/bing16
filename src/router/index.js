import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Keep the return destination available even if a chunk request fails.
import Drafts from '@/studio/Drafts.vue'

const routes = [
    { path: '/drafts', component: Drafts },
    { path: '/write/:id([0-9a-f]+)', component: () => import('@/studio/Write.vue') },
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/bing16',
      name: 'bing16',
      component: HomeView
    },
    {
      path: '/index',
      name: 'index',
      component: HomeView
    },
    {
      path: '/wyzx',
      name: 'wyzx',
      component: HomeView
    },
    {
      path: '/sslx',
      name: 'sslx',
      component: HomeView
    },
    {
      path: '/fgly',
      name: 'fgly',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: HomeView
    },
    {
      path: '/article/:pathMatch(.*)*',
      name: 'article',
      component: () => import('../views/Article.vue')
    }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes
})

export default router
