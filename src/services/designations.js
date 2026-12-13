const API_BASE_URL = 'http://localhost/hms_api'

async function requestJson(endpoint, options) {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`, options)
  const payload = await response.json()

  if (!response.ok || (payload.message && payload.message.startsWith('Failed'))) {
    throw new Error(payload.message || `Request failed (${response.status})`)
  }

  return payload
}

export async function getDesignations() {
  const data = await requestJson('designation.php')

  if (!Array.isArray(data)) {
    throw new Error('The designation list response was not an array.')
  }
  return data
}

export function saveDesignation(payload) {
  return requestJson('designation_add.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
}

export function deleteDesignation(id) {
  return requestJson('designation_delete.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  })
}
