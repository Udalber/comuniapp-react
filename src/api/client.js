import axios from 'axios'
import {
  createOrder,
  ensureSeed,
  getBookBySlug,
  getBooks,
  getCategories,
  getOrderByNumber,
  getOrdersForCurrentUser,
  getSession,
  loginUser,
  logoutUser,
  registerUser,
  updateProfile,
} from '../mock/store.js'

function parseBody(data) {
  if (data == null || data === '') return {}
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return {}
    }
  }
  return data
}

function ok(data, config, status = 200) {
  return {
    data,
    status,
    statusText: 'OK',
    headers: { 'content-type': 'application/json' },
    config,
    request: {},
  }
}

function fail(message, config, status = 400) {
  const error = new Error(message)
  error.response = {
    data: { detail: message },
    status,
    statusText: 'Error',
    headers: {},
    config,
  }
  error.config = config
  error.isAxiosError = true
  return Promise.reject(error)
}

async function mockAdapter(config) {
  ensureSeed()
  await new Promise((r) => setTimeout(r, 120))

  const method = (config.method || 'get').toLowerCase()
  const url = (config.url || '').replace(/\?.*$/, '')
  const params = config.params || {}
  const body = parseBody(config.data)

  try {
    if (method === 'get' && url === '/categories') {
      return ok(getCategories(), config)
    }
    if (method === 'get' && url === '/books') {
      return ok(getBooks(params), config)
    }
    if (method === 'get' && url.startsWith('/books/')) {
      const slug = decodeURIComponent(url.slice('/books/'.length))
      const book = getBookBySlug(slug)
      if (!book) return fail('Libro no encontrado.', config, 404)
      return ok(book, config)
    }
    if (method === 'post' && url === '/auth/register') {
      const user = registerUser(body)
      const session = loginUser({ email: body.email, password: body.password })
      return ok(session, config, 201)
    }
    if (method === 'post' && url === '/auth/login') {
      return ok(loginUser(body), config)
    }
    if (method === 'post' && url === '/auth/logout') {
      logoutUser()
      return ok({ ok: true }, config)
    }
    if (method === 'get' && url === '/auth/me') {
      const session = getSession()
      if (!session) return fail('No autenticado.', config, 401)
      return ok(session, config)
    }
    if (method === 'put' && url === '/auth/profile') {
      return ok(updateProfile(body), config)
    }
    if (method === 'get' && url === '/orders') {
      return ok(getOrdersForCurrentUser(), config)
    }
    if (method === 'get' && url.startsWith('/orders/')) {
      const number = decodeURIComponent(url.slice('/orders/'.length))
      const order = getOrderByNumber(number)
      if (!order) return fail('Pedido no encontrado.', config, 404)
      return ok(order, config)
    }
    if (method === 'post' && url === '/orders') {
      return ok(createOrder(body), config, 201)
    }
    return fail(`Ruta mock no implementada: ${method.toUpperCase()} ${url}`, config, 404)
  } catch (err) {
    return fail(err.message || 'Error en la API mock.', config, err.status || 400)
  }
}

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  adapter: mockAdapter,
})

client.interceptors.request.use((config) => {
  const session = getSession()
  if (session?.token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${session.token}`
  }
  return config
})

export default client
