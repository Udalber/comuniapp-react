import { books as seedBooks, categories, demoUser } from './data.js'

const USERS_KEY = 'comuniapp_users'
const ORDERS_KEY = 'comuniapp_orders'
const SESSION_KEY = 'comuniapp_session'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function ensureSeed() {
  const users = read(USERS_KEY, null)
  if (!users) {
    write(USERS_KEY, [
      {
        id: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        password: demoUser.password,
      },
    ])
  }
  if (!read(ORDERS_KEY, null)) write(ORDERS_KEY, [])
}

export function getCategories() {
  return categories.map((c) => ({
    ...c,
    bookCount: seedBooks.filter((b) => b.categoryId === c.id).length,
  }))
}

export function getBooks({ q = '', category = '', condition = '' } = {}) {
  const query = q.trim().toLowerCase()
  return seedBooks.filter((b) => {
    const matchQ =
      !query ||
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query) ||
      (b.isbn || '').includes(query)
    const matchCat = !category || b.categorySlug === category
    const matchCond = !condition || b.condition === condition
    return matchQ && matchCat && matchCond
  })
}

export function getBookBySlug(slug) {
  return seedBooks.find((b) => b.slug === slug) || null
}

export function getBookById(id) {
  return seedBooks.find((b) => b.id === Number(id)) || null
}

export function registerUser({ name, email, password }) {
  const users = read(USERS_KEY, [])
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    const err = new Error('Ya existe una cuenta con ese correo.')
    err.status = 400
    throw err
  }
  const user = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
  }
  users.push(user)
  write(USERS_KEY, users)
  return publicUser(user)
}

export function loginUser({ email, password }) {
  const users = read(USERS_KEY, [])
  const user = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
  )
  if (!user) {
    const err = new Error('Correo o contraseña incorrectos.')
    err.status = 401
    throw err
  }
  const session = { token: `mock-${user.id}-${Date.now()}`, user: publicUser(user) }
  write(SESSION_KEY, session)
  return session
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  return read(SESSION_KEY, null)
}

export function updateProfile({ name, email }) {
  const session = getSession()
  if (!session) {
    const err = new Error('No autenticado.')
    err.status = 401
    throw err
  }
  const users = read(USERS_KEY, [])
  const idx = users.findIndex((u) => u.id === session.user.id)
  if (idx < 0) throw Object.assign(new Error('Usuario no encontrado'), { status: 404 })
  users[idx] = { ...users[idx], name: name.trim(), email: email.trim().toLowerCase() }
  write(USERS_KEY, users)
  const next = { ...session, user: publicUser(users[idx]) }
  write(SESSION_KEY, next)
  return next.user
}

export function createOrder(payload) {
  const session = getSession()
  if (!session) {
    const err = new Error('Debes iniciar sesión para comprar.')
    err.status = 401
    throw err
  }
  const orders = read(ORDERS_KEY, [])
  const number = `CA-${String(orders.length + 1).padStart(5, '0')}`
  const estimated = new Date()
  estimated.setDate(estimated.getDate() + 5)
  const order = {
    id: Date.now(),
    number,
    userId: session.user.id,
    status: 'confirmed',
    statusLabel: 'Confirmado',
    paymentMethod: payload.paymentMethod,
    shipping: payload.shipping,
    items: payload.items,
    subtotal: payload.subtotal,
    shippingCost: payload.shippingCost,
    total: payload.total,
    createdAt: new Date().toISOString(),
    estimatedDelivery: estimated.toISOString().slice(0, 10),
  }
  orders.unshift(order)
  write(ORDERS_KEY, orders)
  return order
}

export function getOrdersForCurrentUser() {
  const session = getSession()
  if (!session) return []
  return read(ORDERS_KEY, []).filter((o) => o.userId === session.user.id)
}

export function getOrderByNumber(number) {
  return read(ORDERS_KEY, []).find((o) => o.number === number) || null
}

function publicUser(user) {
  return { id: user.id, email: user.email, name: user.name }
}
