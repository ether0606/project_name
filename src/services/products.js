const API_BASE_URL = 'http://localhost:8000/api'

async function requestJson(endpoint, options) {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, options)
  const payload = await response.json()

  if (!response.ok || (payload.message && payload.message.startsWith('Failed'))) {
    throw new Error(payload.message || `Request failed (${response.status})`)
  }

  return payload
}

export async function getproducts() {
  const data = await requestJson('products')

  if (!Array.isArray(data.data)) {
    throw new Error('The product list response was not an array.')
  }
  return data
}
export async function getproduct(id) {
  const data = await requestJson(`products/${id}`)
  return data
}

export function saveProduct(payload) {
  return requestJson('products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}
export function updateProduct(id, payload) {
  return requestJson(`products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export function deleteProduct(id) {
  return requestJson('products/' + id, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  })
}
