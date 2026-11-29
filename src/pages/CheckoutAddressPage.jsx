import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import CheckoutSteps from '../components/CheckoutSteps.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function CheckoutAddressPage() {
  const { items, checkout, setShipping } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(checkout.shipping)
  const [error, setError] = useState('')

  if (items.length === 0) return <Navigate to="/cart" replace />

  function onChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    if (!form.line1.trim() || !form.city.trim() || !form.phone.trim() || !form.postalCode.trim()) {
      setError('Completa dirección, ciudad, código postal y teléfono.')
      return
    }
    setShipping(form)
    navigate('/checkout/payment')
  }

  return (
    <div className="container page-section">
      <h1>Dirección de envío</h1>
      <CheckoutSteps current="address" />
      {error && <div className="form-error">{error}</div>}
      <form className="card" style={{ padding: 24, maxWidth: 560 }} onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="line1">Dirección</label>
          <input id="line1" className="input" name="line1" value={form.line1} onChange={onChange} required />
        </div>
        <div className="field">
          <label htmlFor="city">Ciudad</label>
          <input id="city" className="input" name="city" value={form.city} onChange={onChange} required />
        </div>
        <div className="field">
          <label htmlFor="department">Departamento</label>
          <input
            id="department"
            className="input"
            name="department"
            value={form.department}
            onChange={onChange}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="postalCode">Código postal</label>
          <input
            id="postalCode"
            className="input"
            name="postalCode"
            value={form.postalCode}
            onChange={onChange}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Teléfono</label>
          <input id="phone" className="input" name="phone" value={form.phone} onChange={onChange} required />
        </div>
        <div className="field">
          <label htmlFor="instructions">Instrucciones (opcional)</label>
          <textarea
            id="instructions"
            className="input"
            name="instructions"
            rows={3}
            value={form.instructions}
            onChange={onChange}
          />
        </div>
        <div className="row-actions">
          <Link to="/cart" className="btn btn--outline">
            Volver al carrito
          </Link>
          <button type="submit" className="btn btn--primary">
            Continuar al pago
          </button>
        </div>
      </form>
    </div>
  )
}
