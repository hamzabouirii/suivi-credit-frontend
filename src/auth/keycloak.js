import axios from 'axios';

const TOKEN_URL = 'http://localhost:8081/realms/suivit-credit/protocol/openid-connect/token';
const CLIENT_ID = 'spring-boot-app';
const CLIENT_SECRET = '47EAUVlapKS4M8A5cRmTH1AH3iIU1So1';

export async function login(username, password) {
  const params = new URLSearchParams();
  params.append('grant_type', 'password');
  params.append('client_id', CLIENT_ID);
  params.append('client_secret', CLIENT_SECRET);
  params.append('username', username);
  params.append('password', password);

  try {
    const response = await axios.post(TOKEN_URL, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });

    localStorage.setItem('access_token', response.data.access_token);
    return response.data.access_token;
  } catch (error) {
    console.error('Login failed', error.response?.data || error.message);
    throw error;
  }
}

export function logout() {
  localStorage.removeItem('access_token');
}

export function getToken() {
  return localStorage.getItem('access_token');
}

export function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export function getUserRoles() {
  const token = getToken();
  if (!token) return [];
  const payload = parseJwt(token);
  return payload?.realm_access?.roles || [];
}

export function isLoggedIn() {
  return !!getToken();
}
