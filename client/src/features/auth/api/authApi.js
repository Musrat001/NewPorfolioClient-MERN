import { requestJson } from '../../../shared/api/httpClient.js';

export const ensureCsrfToken = async () => {
  const response = await requestJson('/auth/csrf', { method: 'GET' });
  return response.data?.csrfToken;
};

export const registerUser = async ({ name, username, email, password }) => {
  const csrfToken = await ensureCsrfToken();
  const response = await requestJson('/auth/register', {
    method: 'POST',
    headers: csrfToken ? { 'X-CSRF-Token': csrfToken } : {},
    body: JSON.stringify({ name, username, email, password }),
  });
  return response.data.user;
};

export const loginUser = async ({ identifier, password }) => {
  const csrfToken = await ensureCsrfToken();
  const response = await requestJson('/auth/login', {
    method: 'POST',
    headers: csrfToken ? { 'X-CSRF-Token': csrfToken } : {},
    body: JSON.stringify({ identifier, password }),
  });
  return response.data.user;
};

export const logoutUser = async () => {
  const csrfToken = await ensureCsrfToken();
  await requestJson('/auth/logout', {
    method: 'POST',
    headers: csrfToken ? { 'X-CSRF-Token': csrfToken } : {},
  });
};

export const fetchCurrentUser = async () => {
  const response = await requestJson('/auth/me', { method: 'GET' });
  return response.data.user;
};
