import apiClient from './apiClient';

export async function getCurrentUserProfile() {
  const { data } = await apiClient.get('/users/me');
  return data;
}

export async function getUserProfile(userId) {
  const { data } = await apiClient.get(`/users/${userId}`);
  return data;
}
