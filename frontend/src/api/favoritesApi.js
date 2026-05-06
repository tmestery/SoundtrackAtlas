import apiClient from './client'

export async function listFavorites() {
  const { data } = await apiClient.get('/favorites')
  return data
}

export async function addFavorite(payload) {
  const { data } = await apiClient.post('/favorites', payload)
  return data
}

export async function updateFavorite(id, payload) {
  const { data } = await apiClient.put(`/favorites/${id}`, payload)
  return data
}

export async function removeFavorite(id) {
  await apiClient.delete(`/favorites/${id}`)
}
