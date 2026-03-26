import apiClient from './apiClient';

export async function reactToIdea(payload) {
  const { data } = await apiClient.post('/reactions', payload);
  return data;
}

export async function removeReaction(ideaId) {
  const { data } = await apiClient.delete('/reactions', { params: { ideaId } });
  return data;
}

export async function addComment(payload) {
  const { data } = await apiClient.post('/comments', payload);
  return data;
}

export async function getComments(ideaId) {
  const { data } = await apiClient.get('/comments', { params: { ideaId } });
  return data;
}

export async function followUser(userId) {
  const { data } = await apiClient.post('/follow', { userId });
  return data;
}

export async function unfollowUser(userId) {
  const { data } = await apiClient.delete('/follow', { params: { userId } });
  return data;
}

export async function saveIdea(ideaId) {
  const { data } = await apiClient.post('/saved-ideas', { ideaId });
  return data;
}

export async function unsaveIdea(ideaId) {
  const { data } = await apiClient.delete('/saved-ideas', { params: { ideaId } });
  return data;
}

export async function getActivity() {
  const { data } = await apiClient.get('/activity');
  return data;
}
