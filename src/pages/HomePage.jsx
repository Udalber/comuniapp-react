import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fetchCategories } from '../api/books.js'

export default function HomePage() {
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error)
  }, [])

  function onSearch(e) {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q')?.toString().trim() || ''
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : '/catalog')
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero__title">Tu librería comunitaria, en un solo lugar</h1>
          <p className="hero__subtitle">
            Descubre libros de vendedores locales, restauradores y bibliotecarios de tu comunidad
            en Bogotá.
          </p>
          <form className="hero__search" onSubmit={onSearch} role="search">
            <label className="sr-only" htmlFor="hero-search">
              ¿Qué libro buscas?
            </label>
            <div className="hero__search-row">
              <input
                id="hero-search"
                className="input"
                name="q"
                type="search"
                placeholder="Título, autor o ISBN..."
              />
              <button type="submit" className="btn btn--primary">
                Buscar
              </button>
            </div>
          </form>
          <div className="hero__actions">
            <Link to="/catalog" className="btn btn--accent">
              Explorar catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="categories" aria-labelledby="categories-heading">
        <div className="container">
          <header className="categories__header">
            <h2 id="categories-heading" className="h2">
              Explora por categoría
            </h2>
            <p className="text-secondary text-body-small">
              Encuentra libros por género en nuestro catálogo comunitario.
            </p>
          </header>
          <ul className="categories__grid">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link to={`/catalog?category=${cat.slug}`}>
                  <article className="card category-card">
                    <div className="category-card__icon" aria-hidden="true">
                      {cat.name.slice(0, 1)}
                    </div>
                    <h3 className="category-card__title">{cat.name}</h3>
                    <p className="book-card__meta">
                      {cat.bookCount} {cat.bookCount === 1 ? 'libro' : 'libros'}
                    </p>
                  </article>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
