import { requestJson } from '../../../shared/api/httpClient.js';

export const fetchSystemHealth = async ({ verbose = true, signal } = {}) => {
  const response = await requestJson(`/health?verbose=${verbose}`, { signal });
  return response.data;
};
