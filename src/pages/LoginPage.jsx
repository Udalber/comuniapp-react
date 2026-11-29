import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('demo@comuniapp.co')
  const [password, setPassword] = useState('comuniapp123')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await login(email, password)
      navigate(location.state?.from || '/catalog', { replace: true })
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'No se pudo iniciar sesión.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-split">
      <aside className="auth-brand">
        <div>
          <h1>ComuniApp</h1>
          <p>Librería Virtual Comunitaria</p>
          <p style={{ marginTop: 16, opacity: 0.9 }}>
            Conectamos lectores, vendedores y restauradores de libros en Bogotá
          </p>
        </div>
      </aside>
      <div className="auth-panel">
        <form className="auth-form" onSubmit={onSubmit}>
          <h2>Iniciar sesión</h2>
          <p className="muted">Ingresa tus credenciales para acceder a tu cuenta</p>
          {error && <div className="form-error">{error}</div>}
          <div className="field">
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              id="login-email"
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="btn btn--primary btn-block" type="submit" disabled={submitting}>
            {submitting ? 'Entrando...' : 'Iniciar sesión'}
          </button>
          <p className="muted" style={{ marginTop: 16, textAlign: 'center' }}>
            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
          </p>
          <p className="text-body-xsmall muted" style={{ marginTop: 8 }}>
            Demo: demo@comuniapp.co / comuniapp123
          </p>
        </form>
      </div>
    </div>
  )
}
