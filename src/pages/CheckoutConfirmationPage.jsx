import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchOrder } from '../api/orders.js'
import { formatCop } from '../mock/data.js'

export default function CheckoutConfirmationPage() {
  const [params] = useSearchParams()
  const number = params.get('order')
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!number) {
      setError('No se encontró el número de pedido.')
      return
    }
    fetchOrder(number)
      .then(setOrder)
      .catch((err) => setError(err.response?.data?.detail || err.message))
  }, [number])

  return (
    <div className="container page-section" style={{ textAlign: 'center', maxWidth: 640 }}>
      <h1>¡Pedido confirmado!</h1>
      {error && <div className="form-error">{error}</div>}
      {order && (
        <div className="card order-card" style={{ textAlign: 'left', marginTop: 24 }}>
          <p>
            Número: <strong>{order.number}</strong>
          </p>
          <p>Estado: {order.statusLabel}</p>
          <p>Entrega estimada: {order.estimatedDelivery}</p>
          <p>Total: {formatCop(order.total)}</p>
          <p className="muted">
            Envío a {order.shipping.line1}, {order.shipping.city}
          </p>
        </div>
      )}
      <div className="row-actions" style={{ justifyContent: 'center' }}>
        <Link to="/orders" className="btn btn--primary">
          Ver mis pedidos
        </Link>
        <Link to="/catalog" className="btn btn--outline">
          Seguir comprando
        </Link>
      </div>
    </div>
  )
}
