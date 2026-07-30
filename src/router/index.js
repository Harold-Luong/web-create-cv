import DefaultLayout from '@/layout/DefaultLayout.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/pages/HomePage.vue'),
    },
    {
      path: '/templates',
      name: 'templates',
      component: () => import('@/pages/TemplatesPage.vue'),
    },
    {
      path: '/editor/:id',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'editor',
          component: () => import('@/pages/EditorPage.vue'),
        },
      ],
    },
  ],
})

export default router
