import apiClient from './apiClient';

export async function runAdminQuery(question) {
  const { data } = await apiClient.post('/admin/query', { question });
  return data;
}

export async function adminLogin({ username, password }) {
  const { data } = await apiClient.post('/admin/login', { username, password });
  return data;
}
