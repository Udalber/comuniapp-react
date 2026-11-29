import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchBooks, fetchCategories } from '../api/books.js'
import BookCard from '../components/BookCard.jsx'
import { CONDITION_OPTIONS } from '../mock/data.js'

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || ''
  const condition = params.get('condition') || ''

  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error)
  }, [])

  useEffect(() => {
    setLoading(true)
    fetchBooks({ q, category, condition })
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [q, category, condition])

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  return (
    <div className="container catalog-layout">
      <aside className="card filters" aria-label="Filtros">
        <h2 className="h4">Filtros</h2>
        <div className="filters__group">
          <h3 className="h4">Categoría</h3>
          <label className="filters__option">
            <input
              type="radio"
              name="category"
              checked={!category}
              onChange={() => setFilter('category', '')}
            />
            Todas
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="filters__option">
              <input
                type="radio"
                name="category"
                checked={category === cat.slug}
                onChange={() => setFilter('category', cat.slug)}
              />
              {cat.name}
            </label>
          ))}
        </div>
        <div className="filters__group">
          <h3 className="h4">Estado del libro</h3>
          <label className="filters__option">
            <input
              type="radio"
              name="condition"
              checked={!condition}
              onChange={() => setFilter('condition', '')}
            />
            Todos
          </label>
          {CONDITION_OPTIONS.map((opt) => (
            <label key={opt.value} className="filters__option">
              <input
                type="radio"
                name="condition"
                checked={condition === opt.value}
                onChange={() => setFilter('condition', opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
      </aside>

      <section>
        <header style={{ marginBottom: 24 }}>
          <h1 className="h2">Catálogo</h1>
          <p className="muted">
            {q ? `Resultados para “${q}”` : 'Libros disponibles en la comunidad'}
            {!loading && ` · ${books.length} encontrados`}
          </p>
        </header>
        {error && <div className="form-error">{error}</div>}
        {loading ? (
          <p className="muted">Cargando libros...</p>
        ) : books.length === 0 ? (
          <div className="empty-state">No hay libros con esos filtros.</div>
        ) : (
          <ul className="book-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
