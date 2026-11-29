import { Link } from 'react-router-dom'
import { formatCop } from '../mock/data.js'

export default function BookCard({ book }) {
  return (
    <li>
      <article className="card book-card">
        <Link to={`/catalog/${book.slug}`}>
          <div
            className="book-card__cover"
            style={{ background: book.coverColor || 'var(--primary)' }}
            aria-hidden="true"
          >
            {book.title.slice(0, 1)}
          </div>
        </Link>
        <div className="book-card__body">
          <span className="badge">{book.conditionLabel}</span>
          <h3 className="book-card__title">
            <Link to={`/catalog/${book.slug}`}>{book.title}</Link>
          </h3>
          <p className="book-card__meta">{book.author}</p>
          <p className="book-card__price">{formatCop(book.price)}</p>
        </div>
      </article>
    </li>
  )
}
