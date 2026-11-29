import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { placeOrder } from '../api/orders.js'
import CheckoutSteps from '../components/CheckoutSteps.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatCop } from '../mock/data.js'

const PAYMENT_LABELS = {
  pse: 'PSE',
  nequi: 'Nequi',
  daviplata: 'Daviplata',
  card: 'Tarjeta crédito/débito',
}

export default function CheckoutReviewPage() {
  const { items, checkout, subtotal, shippingCost, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (items.length === 0) return <Navigate to="/cart" replace />
  if (!checkout.shipping.line1) return <Navigate to="/checkout/address" replace />

  async function confirm() {
    setSubmitting(true)
    setError('')
    try {
      const order = await placeOrder({
        paymentMethod: checkout.paymentMethod,
        shipping: checkout.shipping,
        items: items.map((i) => ({
          bookId: i.bookId,
          title: i.title,
          quantity: i.quantity,
          price: i.price,
        })),
        subtotal,
        shippingCost,
        total,
      })
      clearCart()
      navigate(`/checkout/confirmation?order=${encodeURIComponent(order.number)}`, {
        replace: true,
      })
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'No se pudo crear el pedido.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container page-section">
      <h1>Resumen del pedido</h1>
      <CheckoutSteps current="review" />
      {error && <div className="form-error">{error}</div>}

      <div className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h2 className="h4">Envío</h2>
        <p>
          {checkout.shipping.line1}
          <br />
          {checkout.shipping.city}, {checkout.shipping.department} {checkout.shipping.postalCode}
          <br />
          Tel: {checkout.shipping.phone}
        </p>
        <h2 className="h4">Pago</h2>
        <p>{PAYMENT_LABELS[checkout.paymentMethod] || checkout.paymentMethod}</p>
        <h2 className="h4">Ítems</h2>
        <ul>
          {items.map((i) => (
            <li key={i.bookId}>
              {i.title} × {i.quantity} — {formatCop(i.price * i.quantity)}
            </li>
          ))}
        </ul>
        <p>
          Subtotal: {formatCop(subtotal)} · Envío: {formatCop(shippingCost)} ·{' '}
          <strong>Total: {formatCop(total)}</strong>
        </p>
      </div>

      <div className="row-actions">
        <Link to="/checkout/payment" className="btn btn--outline">
          Volver
        </Link>
        <button type="button" className="btn btn--primary" onClick={confirm} disabled={submitting}>
          {submitting ? 'Confirmando...' : 'Confirmar pedido'}
        </button>
      </div>
    </div>
  )
}
