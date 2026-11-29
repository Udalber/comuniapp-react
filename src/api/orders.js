import client from './client.js'

export async function placeOrder(payload) {
  const { data } = await client.post('/orders', payload)
  return data
}

export async function fetchOrders() {
  const { data } = await client.get('/orders')
  return data
}

export async function fetchOrder(number) {
  const { data } = await client.get(`/orders/${encodeURIComponent(number)}`)
  return data
}
