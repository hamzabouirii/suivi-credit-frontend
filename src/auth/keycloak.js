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

    const { access_token, refresh_token, expires_in } = response.data;
    
    // Store tokens with expiration time
    const expirationTime = Date.now() + (expires_in * 1000);
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);
    localStorage.setItem('token_expiration', expirationTime.toString());
    
    console.log('Login successful, token stored');
    return access_token;
  } catch (error) {
    console.error('Login failed', error.response?.data || error.message);
    throw error;
  }
}

export function logout() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('token_expiration');
  console.log('Logged out, tokens removed');
}

export function getToken() {
  const token = localStorage.getItem('access_token');
  const expiration = localStorage.getItem('token_expiration');
  
  // Check if token exists and is not expired
  if (token && expiration) {
    const now = Date.now();
    const expirationTime = parseInt(expiration);
    
    if (now < expirationTime) {
      return token;
    } else {
      // Token expired, clean up
      console.log('Token expired, cleaning up');
      logout();
      return null;
    }
  }
  
  return null;
}

export function parseJwt(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    console.error('Error parsing JWT:', error);
    return null;
  }
}

export function getUserRoles() {
  const token = getToken();
  if (!token) {
    console.log('No valid token found for roles');
    return [];
  }
  
  const payload = parseJwt(token);
  const roles = payload?.realm_access?.roles || [];
  console.log('User roles:', roles);
  return roles;
}

export function isLoggedIn() {
  const token = getToken();
  const loggedIn = !!token;
  console.log('Is logged in:', loggedIn);
  return loggedIn;
}