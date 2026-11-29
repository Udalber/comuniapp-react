import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  function onSearch(e) {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q')?.toString().trim() || ''
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : '/catalog')
  }

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link to="/" className="navbar__brand">
          ComuniApp
        </Link>

        <form className="navbar__search" onSubmit={onSearch} role="search">
          <label className="sr-only" htmlFor="nav-search">
            Buscar libros
          </label>
          <input
            id="nav-search"
            className="input"
            name="q"
            type="search"
            placeholder="Buscar por título, autor o ISBN..."
          />
        </form>

        <ul className="navbar__nav">
          <li>
            <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'navbar__link active' : 'navbar__link')}>
              Catálogo
            </NavLink>
          </li>
          <li>
            <NavLink to="/swagger" className={({ isActive }) => (isActive ? 'navbar__link active' : 'navbar__link')}>
              API / Swagger
            </NavLink>
          </li>
          <li>
            <Link to="/cart" className="navbar__cart">
              Carrito
              {itemCount > 0 && <span className="navbar__cart-badge">{itemCount}</span>}
            </Link>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <NavLink to="/account" className="navbar__link">
                  {user?.name?.split(' ')[0] || 'Mi cuenta'}
                </NavLink>
              </li>
              <li>
                <NavLink to="/orders" className="navbar__link">
                  Pedidos
                </NavLink>
              </li>
              <li>
                <button type="button" className="btn btn--outline" onClick={handleLogout}>
                  Salir
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="navbar__link">
                  Iniciar sesión
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn btn--primary">
                  Registrarse
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </header>
  )
}
