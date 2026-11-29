import { Link, Navigate, useNavigate } from 'react-router-dom'
import CheckoutSteps from '../components/CheckoutSteps.jsx'
import { useCart } from '../context/CartContext.jsx'

const METHODS = [
  { value: 'pse', label: 'PSE' },
  { value: 'nequi', label: 'Nequi' },
  { value: 'daviplata', label: 'Daviplata' },
  { value: 'card', label: 'Tarjeta crédito/débito' },
]

export default function CheckoutPaymentPage() {
  const { items, checkout, setPayment } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) return <Navigate to="/cart" replace />
  if (!checkout.shipping.line1) return <Navigate to="/checkout/address" replace />

  function onSubmit(e) {
    e.preventDefault()
    navigate('/checkout/review')
  }

  return (
    <div className="container page-section">
      <h1>Método de pago</h1>
      <CheckoutSteps current="payment" />
      <form className="card" style={{ padding: 24, maxWidth: 560 }} onSubmit={onSubmit}>
        <p className="muted">Pago simulado para el MVP académico (no se cobra dinero real).</p>
        <div className="stack-gap" style={{ marginTop: 16 }}>
          {METHODS.map((m) => (
            <label key={m.value} className="filters__option">
              <input
                type="radio"
                name="payment"
                checked={checkout.paymentMethod === m.value}
                onChange={() => setPayment(m.value)}
              />
              {m.label}
            </label>
          ))}
        </div>
        <div className="row-actions">
          <Link to="/checkout/address" className="btn btn--outline">
            Volver
          </Link>
          <button type="submit" className="btn btn--primary">
            Ver resumen
          </button>
        </div>
      </form>
    </div>
  )
}
