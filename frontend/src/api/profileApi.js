import apiClient from './client'

export async function getProfile(userId) {
  const { data } = await apiClient.get(`/users/${userId}`)
  return data
}

export async function updateProfile(userId, payload) {
  const { data } = await apiClient.put(`/users/${userId}`, payload)
  return data
}

export async function changePassword(userId, payload) {
  const { data } = await apiClient.put(`/users/${userId}/password`, payload)
  return data
}

export async function deleteAccount(userId) {
  await apiClient.delete(`/users/${userId}`)
}
