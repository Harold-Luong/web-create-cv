import DefaultLayout from '@/layout/DefaultLayout.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/interview',
      name: 'interview',
      component: () => import('@/pages/InterviewPage.vue'),
    },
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
      path: '/examples/faang',
      name: 'faang-example',
      component: () => import('@/pages/FaangExamplePage.vue'),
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
