import apiClient from './client'

export async function generateProfileInsights(payload) {
  const { data } = await apiClient.post('/ai/profile-insights', payload)
  return data
}
