import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden.')
      return
    }
    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await register(form.name, form.email, form.password)
      navigate('/catalog', { replace: true })
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'No se pudo registrar.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-split">
      <aside className="auth-brand">
        <div>
          <h1>ComuniApp</h1>
          <p>Únete a nuestra comunidad de libros</p>
        </div>
      </aside>
      <div className="auth-panel">
        <form className="auth-form" onSubmit={onSubmit}>
          <h2>Crear cuenta</h2>
          {error && <div className="form-error">{error}</div>}
          <div className="field">
            <label htmlFor="reg-name">Nombre completo</label>
            <input
              id="reg-name"
              className="input"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="reg-email">Correo electrónico</label>
            <input
              id="reg-email"
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="reg-password">Contraseña</label>
            <input
              id="reg-password"
              className="input"
              type="password"
              value={form.password}
              onChange={(e) => setField('password', e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="reg-confirm">Confirmar contraseña</label>
            <input
              id="reg-confirm"
              className="input"
              type="password"
              value={form.confirm}
              onChange={(e) => setField('confirm', e.target.value)}
              required
            />
          </div>
          <button className="btn btn--primary btn-block" type="submit" disabled={submitting}>
            {submitting ? 'Creando...' : 'Crear cuenta'}
          </button>
          <p className="muted" style={{ marginTop: 16, textAlign: 'center' }}>
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
