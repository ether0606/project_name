<template>
  <main class="container py-4">
    <div class="mb-4">
      <router-link :to="{ name: 'product-list' }" class="text-decoration-none">
        &larr; Back to products
      </router-link>
      <h1 class="h2 mt-2 mb-1">{{ isEditing ? 'Edit product' : 'Add product' }}</h1>
      <p class="text-body-secondary mb-0">
        {{ isEditing ? 'Update the product details.' : 'Enter the new product details.' }}
      </p>
    </div>

    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <div v-if="loading" class="text-body-secondary py-4" role="status">
      Loading product…
    </div>

    <section v-else-if="formReady" class="card">
      <div class="card-body">
        <form @submit.prevent="saveProduct">
          <div class="mb-3">
            <label class="form-label" for="name">Name</label>
            <input
              id="name"
              v-model.trim="form.name"
              class="form-control"
              type="text"
              maxlength="150"
              required
            >
          </div>
          <div class="mb-3">
            <label class="form-label" for="description">Description</label>
            <textarea
              id="description"
              v-model.trim="form.description"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          <div class="mb-3">
            <label class="form-label" for="price">Price</label>
            <textarea
              id="price"
              v-model.trim="form.price"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit" :disabled="saving">
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
            <router-link class="btn btn-outline-secondary" :to="{ name: 'product-list' }">
              Cancel
            </router-link>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script>
import { getproduct, saveProduct,updateProduct } from '../services/products'

function emptyForm() {
  return {
    id: null,
    name: '',
    description: '',
    price: ''
  }
}

export default {
  name: 'ProductForm',
  data() {
    return {
      form: emptyForm(),
      formReady: false,
      loading: false,
      saving: false,
      error: ''
    }
  },
  computed: {
    isEditing() {
      return Boolean(this.$route.params.id)
    }
  },
  watch: {
    '$route.params.id'() {
      this.loadproduct()
    }
  },
  created() {
    this.loadproduct()
  },
  methods: {
    async loadproduct() {
      this.error = ''
      this.form = emptyForm()
      this.formReady = !this.isEditing

      if (!this.isEditing) {
        this.loading = false
        return
      }

      this.loading = true

      try {
        const products = await getproduct(this.$route.params.id)
        const product=products.data
        if (!product) {
          throw new Error('The requested product was not found.')
        }

        this.form = {
          id: product.id,
          name: product.name || '',
          description: product.description || '',
          price: product.price || ''
        }
        this.formReady = true
      } catch (error) {
        this.error = `Could not load product: ${error.message}`
      } finally {
        this.loading = false
      }
    },
    async saveProduct() {
      this.saving = true
      this.error = ''

      try {
        const payload = {
          name: this.form.name,
          description: this.form.description,
          price: this.form.price
        }
        let result = []
        if(this.isEditing){
          result = await saveProduct(payload)
        }else{
          result = await updateProduct(this.form.id, payload)
        }
        
        await this.$router.push({
          name: 'product-list',
          query: { notice: result.message || 'Produt saved.' }
        })
      } catch (error) {
        this.error = `Could not save product: ${error.message}`
      } finally {
        this.saving = false
      }
    }
  }
}
</script>
