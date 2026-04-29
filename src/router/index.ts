import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: 'Home | Jin Yu Material' }
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('../views/ProductList.vue'),
    meta: { title: 'Products | Jin Yu Material' }
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetail.vue'),
    meta: { title: 'Product Detail | Jin Yu Material' }
  },
  {
    path: '/cases',
    name: 'Cases',
    component: () => import('../views/CaseList.vue'),
    meta: { title: 'Cases | Jin Yu Material' }
  },
  {
    path: '/cases/:id',
    name: 'CaseDetail',
    component: () => import('../views/CaseDetail.vue'),
    meta: { title: 'Case Detail | Jin Yu Material' }
  },
  {
    path: '/application',
    name: 'Application',
    component: () => import('../views/Application.vue'),
    meta: { title: 'Application Scenarios | Jin Yu Material' }
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('../views/NewsList.vue'),
    meta: { title: 'News | Jin Yu Material' }
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: () => import('../views/NewsDetail.vue'),
    meta: { title: 'News Detail | Jin Yu Material' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue'),
    meta: { title: 'About Us | Jin Yu Material' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/Contact.vue'),
    meta: { title: 'Contact Us | Jin Yu Material' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string;
  }
  next();
});

export default router;
