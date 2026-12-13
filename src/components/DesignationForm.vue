<template>
  <main class="container py-4">
    <div class="mb-4">
      <router-link :to="{ name: 'designation-list' }" class="text-decoration-none">
        &larr; Back to designations
      </router-link>
      <h1 class="h2 mt-2 mb-1">{{ isEditing ? 'Edit designation' : 'Add designation' }}</h1>
      <p class="text-body-secondary mb-0">
        {{ isEditing ? 'Update the designation details.' : 'Enter the new designation details.' }}
      </p>
    </div>

    <div v-if="error" class="alert alert-danger" role="alert">{{ error }}</div>
    <div v-if="loading" class="text-body-secondary py-4" role="status">
      Loading designation…
    </div>

    <section v-else-if="formReady" class="card">
      <div class="card-body">
        <form @submit.prevent="saveDesignation">
          <div class="mb-3">
            <label class="form-label" for="designation-name">Name</label>
            <input
              id="designation-name"
              v-model.trim="form.desig_name"
              class="form-control"
              type="text"
              maxlength="150"
              required
            >
          </div>
          <div class="mb-3">
            <label class="form-label" for="designation-description">Description</label>
            <textarea
              id="designation-description"
              v-model.trim="form.desig_des"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit" :disabled="saving">
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
            <router-link class="btn btn-outline-secondary" :to="{ name: 'designation-list' }">
              Cancel
            </router-link>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script>
import { getDesignations, saveDesignation } from '../services/designations'

function emptyForm() {
  return {
    id: null,
    desig_name: '',
    desig_des: ''
  }
}

export default {
  name: 'DesignationForm',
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
      this.loadDesignation()
    }
  },
  created() {
    this.loadDesignation()
  },
  methods: {
    async loadDesignation() {
      this.error = ''
      this.form = emptyForm()
      this.formReady = !this.isEditing

      if (!this.isEditing) {
        this.loading = false
        return
      }

      this.loading = true

      try {
        const designations = await getDesignations()
        const designation = designations.find(
          item => String(item.id) === String(this.$route.params.id)
        )

        if (!designation) {
          throw new Error('The requested designation was not found.')
        }

        this.form = {
          id: designation.id,
          desig_name: designation.desig_name || '',
          desig_des: designation.desig_des || ''
        }
        this.formReady = true
      } catch (error) {
        this.error = `Could not load designation: ${error.message}`
      } finally {
        this.loading = false
      }
    },
    async saveDesignation() {
      this.saving = true
      this.error = ''

      try {
        const payload = {
          desig_name: this.form.desig_name,
          desig_des: this.form.desig_des
        }
        if (this.isEditing) {
          payload.id = this.form.id
        }

        const result = await saveDesignation(payload)
        await this.$router.push({
          name: 'designation-list',
          query: { notice: result.message || 'Designation saved.' }
        })
      } catch (error) {
        this.error = `Could not save designation: ${error.message}`
      } finally {
        this.saving = false
      }
    }
  }
}
</script>
