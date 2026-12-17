import { requestJson } from '../../../shared/api/httpClient.js';

export const submitContactMessage = async ({ name, email, subject, message }) => {
  const response = await requestJson('/contact', {
    method: 'POST',
    body: JSON.stringify({ name, email, subject, message }),
  });

  return response.data;
};
