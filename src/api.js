import { API_URL } from './config.js';

export const request = async (path, { method = 'GET', body, token } = {}) => {
  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the server. Please try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(data?.message ?? 'Something went wrong. Please try again.');
    error.status = response.status;
    throw error;
  }
  return data;
};
