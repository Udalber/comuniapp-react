import client from './client.js'

export async function login(email, password) {
  const { data } = await client.post('/auth/login', { email, password })
  return data
}

export async function register(name, email, password) {
  const { data } = await client.post('/auth/register', { name, email, password })
  return data
}

export async function logout() {
  await client.post('/auth/logout')
}

export async function fetchSession() {
  const { data } = await client.get('/auth/me')
  return data
}

export async function saveProfile(name, email) {
  const { data } = await client.put('/auth/profile', { name, email })
  return data
}
