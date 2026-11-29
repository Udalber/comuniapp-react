import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchOrders } from '../api/orders.js'
import { formatCop } from '../mock/data.js'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((err) => setError(err.response?.data?.detail || err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="container page-section">
      <h1>Mis pedidos</h1>
      {loading && <p className="muted">Cargando...</p>}
      {error && <div className="form-error">{error}</div>}
      {!loading && orders.length === 0 && (
        <div className="empty-state">
          <p>Aún no tienes pedidos.</p>
          <Link to="/catalog" className="btn btn--primary">
            Ir al catálogo
          </Link>
        </div>
      )}
      {orders.map((order) => (
        <article key={order.id} className="card order-card">
          <h2 className="h4">{order.number}</h2>
          <p className="muted">
            {new Date(order.createdAt).toLocaleString('es-CO')} · {order.statusLabel}
          </p>
          <p>Total: {formatCop(order.total)}</p>
          <ul>
            {order.items.map((item, idx) => (
              <li key={`${order.id}-${idx}`}>
                {item.title} × {item.quantity}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
