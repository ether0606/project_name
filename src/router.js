import { createRouter, createWebHistory } from 'vue-router'
import DesignationCrud from './components/DesignationCrud.vue'
import DesignationForm from './components/DesignationForm.vue'
import Product from './components/Product.vue'
import ProductForm from './components/ProductForm.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: { name: 'designation-list' }
    },
    {
      path: '/designations',
      name: 'designation-list',
      component: DesignationCrud
    },
    {
      path: '/designations/new',
      name: 'designation-create',
      component: DesignationForm
    },
    {
      path: '/designations/:id/edit',
      name: 'designation-edit',
      component: DesignationForm
    },
    {
      path: '/products',
      name: 'product-list',
      component: Product
    },
    {
      path: '/products/new',
      name: 'product-create',
      component: ProductForm
    },
    {
      path: '/products/:id/edit',
      name: 'product-edit',
      component: ProductForm
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'designation-list' }
    }
  ]
})

export default router
