const API_BASE_URL = 'http://localhost:8000/api'

async function requestJson(endpoint, options) {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, options)
  const payload = await response.json()

  if (!response.ok || (payload.message && payload.message.startsWith('Failed'))) {
    throw new Error(payload.message || `Request failed (${response.status})`)
  }

  return payload
}

export async function getcategories() {
  const data = await requestJson('categories')

  if (!Array.isArray(data.data)) {
    throw new Error('The category list response was not an array.')
  }
  return data
}
export async function getcategory(id) {
  const data = await requestJson(`categories/${id}`)
  return data
}

export function saveCategory(payload) {
  return requestJson('categories', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}
export function updateCategory(id, payload) {
  return requestJson(`categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export function deleteCategory(id) {
  return requestJson('categories/' + id, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  })
}
