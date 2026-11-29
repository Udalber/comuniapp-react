const STEPS = [
  { key: 'address', label: '1. Dirección', path: '/checkout/address' },
  { key: 'payment', label: '2. Pago', path: '/checkout/payment' },
  { key: 'review', label: '3. Resumen', path: '/checkout/review' },
]

export default function CheckoutSteps({ current }) {
  const order = ['address', 'payment', 'review']
  const currentIdx = order.indexOf(current)

  return (
    <ol className="checkout-steps" aria-label="Pasos del checkout">
      {STEPS.map((step, idx) => {
        let cls = 'checkout-steps__item'
        if (idx < currentIdx) cls += ' is-done'
        if (idx === currentIdx) cls += ' is-active'
        return (
          <li key={step.key} className={cls}>
            {step.label}
          </li>
        )
      })}
    </ol>
  )
}
