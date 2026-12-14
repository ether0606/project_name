<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h1 class="h2 mb-1">Products</h1>
        <p class="text-body-secondary mb-0">Manage staff product.</p>
      </div>
      <router-link class="btn btn-primary" :to="{ name: 'product-create' }">
        Add Products
      </router-link>
    </div>

    <div v-if="notice" class="alert alert-success" role="status">{{ notice }}</div>
    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>

    <div v-if="loading" class="text-body-secondary py-4" role="status">
      Loading designations…
    </div>
    <div v-else class="table-responsive">
      <table class="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Category</th>
            <th scope="col">Description</th>
            <th scope="col">Price</th>
            <th scope="col" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="products.length === 0">
            <td colspan="5" class="text-center text-body-secondary py-4">
              No products found.
            </td>
          </tr>
          <tr v-for="product in products" :key="product.id">
            <td>{{ product.id }}</td>
            <td>{{ product.name }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.description }}</td>
            <td>{{ product.price }}</td>
            <td class="text-end text-nowrap">
              <router-link
                class="btn btn-sm btn-outline-primary me-2"
                :to="{ name: 'product-edit', params: { id: product.id } }"
              >
                Edit
              </router-link>
              <button
                class="btn btn-sm btn-outline-danger"
                type="button"
                :disabled="deletingId === product.id"
                @click="deleteProduct(product)"
              >
                {{ deletingId === product.id ? 'Deleting…' : 'Delete' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script>
import { deleteProduct, getproducts } from '../services/products'

export default {
  name: 'Product',
  data() {
    return {
      products: [],
      loading: false,
      deletingId: null,
      error: '',
      notice: this.$route.query.notice || ''
    }
  },
  mounted() {
    this.loadProducts()
  },
  methods: {
    async loadProducts() {
      this.loading = true
      this.error = ''

      try {
        let ProductData=await getproducts()
        this.products = ProductData.data
        
      } catch (error) {
        this.error = `Could not load products: ${error.message}`
      } finally {
        this.loading = false
      }
    },
    async deleteProduct(product) {
      if (!window.confirm(`Delete "${product.name}"?`)) {
        return
      }

      this.deletingId = product.id
      this.error = ''
      this.notice = ''

      try {
        const result = await deleteProduct(product.id)
        this.notice = result.message || 'Product deleted.'
        await this.loadProducts()
      } catch (error) {
        this.error = `Could not delete product: ${error.message}`
      } finally {
        this.deletingId = null
      }
    }
  }
}
</script>
