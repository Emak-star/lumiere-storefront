import { Link } from 'react-router-dom'

function generateOrderNumber() {
  return 'LUM-' + Math.random().toString(36).slice(2, 8).toUpperCase()
}

const ORDER_NUMBER = generateOrderNumber()

export default function OrderConfirmationPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <div className="w-14 h-14 bg-sage/10 border border-sage flex items-center justify-center mx-auto mb-8">
        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#6B8F71" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>

      <p className="label-caps text-stone mb-3">Order confirmed</p>
      <h1 className="font-display text-3xl md:text-4xl italic text-bark mb-4">
        Thank you for your order
      </h1>
      <p className="font-accent italic text-stone text-lg mb-2">
        Your ritual is on its way
      </p>
      <p className="text-sm text-stone font-sans mb-8">
        Order reference:{' '}
        <span className="font-medium text-bark">{ORDER_NUMBER}</span>
      </p>
      <p className="text-sm text-stone font-sans max-w-sm mx-auto leading-relaxed mb-12">
        You will receive a confirmation email shortly. Your order will be dispatched within 1–2 working days, with complimentary gift wrapping.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/shop" className="btn-gold">Continue shopping</Link>
        <Link to="/" className="btn-outline">Return home</Link>
      </div>
    </div>
  )
}
