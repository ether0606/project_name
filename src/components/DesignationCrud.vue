<template>
  <main class="container py-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <div>
        <h1 class="h2 mb-1">Designations</h1>
        <p class="text-body-secondary mb-0">Manage staff designations.</p>
      </div>
      <router-link class="btn btn-primary" :to="{ name: 'designation-create' }">
        Add designation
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
            <th scope="col">Description</th>
            <th scope="col">Status</th>
            <th scope="col" class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="designations.length === 0">
            <td colspan="5" class="text-center text-body-secondary py-4">
              No designations found.
            </td>
          </tr>
          <tr v-for="designation in designations" :key="designation.id">
            <td>{{ designation.id }}</td>
            <td>{{ designation.desig_name }}</td>
            <td>{{ designation.desig_des }}</td>
            <td>{{ designation.status }}</td>
            <td class="text-end text-nowrap">
              <router-link
                class="btn btn-sm btn-outline-primary me-2"
                :to="{ name: 'designation-edit', params: { id: designation.id } }"
              >
                Edit
              </router-link>
              <button
                class="btn btn-sm btn-outline-danger"
                type="button"
                :disabled="deletingId === designation.id"
                @click="deleteDesignation(designation)"
              >
                {{ deletingId === designation.id ? 'Deleting…' : 'Delete' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>

<script>
import { deleteDesignation, getDesignations } from '../services/designations'

export default {
  name: 'DesignationCrud',
  data() {
    return {
      designations: [],
      loading: false,
      deletingId: null,
      error: '',
      notice: this.$route.query.notice || ''
    }
  },
  mounted() {
    this.loadDesignations()
  },
  methods: {
    async loadDesignations() {
      this.loading = true
      this.error = ''

      try {
        this.designations = await getDesignations()
        console.log(this.designations);
      } catch (error) {
        this.error = `Could not load designations: ${error.message}`
      } finally {
        this.loading = false
      }
    },
    async deleteDesignation(designation) {
      if (!window.confirm(`Delete "${designation.desig_name}"?`)) {
        return
      }

      this.deletingId = designation.id
      this.error = ''
      this.notice = ''

      try {
        const result = await deleteDesignation(designation.id)
        this.notice = result.message || 'Designation deleted.'
        await this.loadDesignations()
      } catch (error) {
        this.error = `Could not delete designation: ${error.message}`
      } finally {
        this.deletingId = null
      }
    }
  }
}
</script>
