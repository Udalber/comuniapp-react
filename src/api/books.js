import client from './client.js'

export async function fetchCategories() {
  const { data } = await client.get('/categories')
  return data
}

export async function fetchBooks(params = {}) {
  const { data } = await client.get('/books', { params })
  return data
}

export async function fetchBook(slug) {
  const { data } = await client.get(`/books/${encodeURIComponent(slug)}`)
  return data
}
