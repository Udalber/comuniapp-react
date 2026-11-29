import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchBook } from '../api/books.js'
import { useCart } from '../context/CartContext.jsx'
import { formatCop } from '../mock/data.js'

export default function BookDetailPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const [book, setBook] = useState(null)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    fetchBook(slug)
      .then(setBook)
      .catch((err) => setError(err.response?.data?.detail || err.message))
  }, [slug])

  function handleAdd() {
    if (!book) return
    addItem({
      bookId: book.id,
      slug: book.slug,
      title: book.title,
      author: book.author,
      price: book.price,
      coverColor: book.coverColor,
      quantity: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (error) {
    return (
      <div className="container page-section">
        <div className="form-error">{error}</div>
        <Link to="/catalog">Volver al catálogo</Link>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="container page-section">
        <p className="muted">Cargando detalle...</p>
      </div>
    )
  }

  return (
    <div className="container detail">
      <div
        className="detail__cover"
        style={{ background: book.coverColor || 'var(--primary)' }}
        aria-hidden="true"
      >
        {book.title}
      </div>
      <div>
        <span className="badge">{book.conditionLabel}</span>
        <h1>{book.title}</h1>
        <p className="muted">{book.author}</p>
        <p>
          <strong>{formatCop(book.price)}</strong>
        </p>
        <p>{book.description}</p>
        <ul className="muted" style={{ paddingLeft: 18 }}>
          <li>Editorial: {book.editorial || '—'}</li>
          <li>Año: {book.year || '—'}</li>
          <li>ISBN: {book.isbn || '—'}</li>
          <li>Categoría: {book.categoryName}</li>
        </ul>
        {added && <div className="form-success">Libro agregado al carrito.</div>}
        <div className="row-actions">
          <button type="button" className="btn btn--primary" onClick={handleAdd}>
            Agregar al carrito
          </button>
          <Link to="/catalog" className="btn btn--outline">
            Seguir explorando
          </Link>
        </div>
      </div>
    </div>
  )
}
