import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatCop } from '../mock/data.js'

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, shippingCost, total, itemCount } = useCart()

  if (itemCount === 0) {
    return (
      <div className="container page-section empty-state">
        <h1>Carrito vacío</h1>
        <p>Agrega libros desde el catálogo para continuar.</p>
        <Link to="/catalog" className="btn btn--primary">
          Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="container page-section">
      <h1>Carrito de compras</h1>
      <div style={{ overflowX: 'auto' }}>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Libro</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.bookId}>
                <td>
                  <strong>{item.title}</strong>
                  <div className="muted text-body-small">{item.author}</div>
                </td>
                <td>{formatCop(item.price)}</td>
                <td>
                  <div className="qty-control">
                    <button
                      type="button"
                      aria-label="Disminuir"
                      onClick={() => updateQty(item.bookId, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Aumentar"
                      onClick={() => updateQty(item.bookId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>{formatCop(item.price * item.quantity)}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => removeItem(item.bookId)}
                  >
                    Quitar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className="card cart-summary">
        <h2 className="h4">Resumen</h2>
        <p>
          Subtotal: <strong>{formatCop(subtotal)}</strong>
        </p>
        <p>
          Envío: <strong>{formatCop(shippingCost)}</strong>
        </p>
        <p>
          Total: <strong>{formatCop(total)}</strong>
        </p>
        <Link to="/checkout/address" className="btn btn--primary btn-block">
          Continuar al checkout
        </Link>
      </aside>
    </div>
  )
}
