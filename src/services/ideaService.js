import apiClient from './apiClient';

export async function getFeed(page = 0, size = 10) {
  const { data } = await apiClient.get('/feed', { params: { page, size } });
  return data;
}

export async function getPosts(page = 0, size = 10) {
  const { data } = await apiClient.get('/posts', { params: { page, size } });
  return data;
}

export async function getTrending(page = 0, size = 10) {
  const { data } = await apiClient.get('/trending', { params: { page, size } });
  return data;
}

export async function createIdea(payload) {
  const { data } = await apiClient.post('/ideas', payload);
  return data;
}

export async function getIdeas(page = 0, size = 10) {
  const { data } = await apiClient.get('/ideas', { params: { page, size } });
  return data;
}

export async function getIdeaById(id) {
  const { data } = await apiClient.get(`/ideas/${id}`);
  return data;
}

export async function updateIdea(id, payload) {
  const { data } = await apiClient.put(`/ideas/${id}`, payload);
  return data;
}

export async function deleteIdea(id) {
  const { data } = await apiClient.delete(`/ideas/${id}`);
  return data;
}

export async function getUserIdeas(userId, page = 0, size = 10) {
  const { data } = await apiClient.get(`/users/${userId}/ideas`, { params: { page, size } });
  return data;
}
