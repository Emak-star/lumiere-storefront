import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cart'
import { imgUrl } from '@/data/products'

const SHIPPING_THRESHOLD = 60
const PROMO_CODES: Record<string, number> = { SAVE10: 0.1, LUMIERE15: 0.15 }

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal } = useCartStore()
  const navigate = useNavigate()
  const [promoCode, setPromoCode]   = useState('')
  const [discount, setDiscount]     = useState(0)
  const [promoError, setPromoError] = useState('')
  const [promoApplied, setPromoApplied] = useState('')

  const sub         = subtotal()
  const discountAmt = Math.round(sub * discount * 100) / 100
  const afterDisc   = sub - discountAmt
  const shipping    = afterDisc >= SHIPPING_THRESHOLD ? 0 : 4.95
  const total       = afterDisc + shipping

  function applyPromo() {
    const code = promoCode.trim().toUpperCase()
    if (PROMO_CODES[code]) {
      setDiscount(PROMO_CODES[code])
      setPromoApplied(code)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code')
      setDiscount(0)
      setPromoApplied('')
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <p className="font-display text-3xl italic text-bark mb-4">Your bag is empty</p>
        <p className="font-accent italic text-stone text-lg mb-10">Begin your ritual</p>
        <Link to="/shop" className="btn-gold">Shop the collection</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="label-caps mb-2">Review</p>
        <h1 className="font-display text-3xl italic text-bark">Your bag</h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">

        {/* Line items */}
        <div>
          {/* Free shipping progress */}
          {sub < SHIPPING_THRESHOLD && (
            <div className="mb-8 p-4 bg-linen border border-sand">
              <p className="text-xs font-sans text-stone">
                Add{' '}
                <span className="font-medium text-bark">£{(SHIPPING_THRESHOLD - sub).toFixed(2)}</span>
                {' '}more for complimentary shipping
              </p>
              <div className="mt-2 h-0.5 bg-sand overflow-hidden">
                <div
                  className="h-full bg-gold transition-all duration-500"
                  style={{ width: `${Math.min((sub / SHIPPING_THRESHOLD) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}

          <div className="divide-y divide-sand">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-5 py-6">
                <Link to={`/product/${product.slug}`} className="shrink-0">
                  <div className="w-24 h-24 bg-linen overflow-hidden">
                    <img
                      src={imgUrl(product.imageId, 'sm')}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="label-caps text-stone text-[10px] mb-1 capitalize">{product.category}</p>
                  <Link to={`/product/${product.slug}`}>
                    <p className="font-display italic text-bark text-sm leading-snug hover:text-stone transition-colors">
                      {product.name}
                    </p>
                  </Link>
                  <p className="text-xs text-stone mt-1 font-sans">{product.size}</p>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-sand">
                      <button
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-bark hover:bg-linen transition-colors text-sm"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-sans text-bark">{quantity}</span>
                      <button
                        onClick={() => updateQty(product.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-bark hover:bg-linen transition-colors text-sm"
                        aria-label="Increase quantity"
                        disabled={quantity >= product.stockCount}
                      >
                        +
                      </button>
                    </div>
                    <p className="font-accent text-lg text-bark">£{(product.price * quantity).toFixed(2)}</p>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(product.id)}
                  className="text-stone hover:text-bark transition-colors shrink-0"
                  aria-label="Remove item"
                >
                  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link to="/shop" className="label-caps text-stone hover:text-bark transition-colors text-[10px]">
              ← Continue shopping
            </Link>
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-linen border border-sand p-6 lg:sticky lg:top-24">
          <p className="label-caps mb-6">Order summary</p>

          <div className="space-y-3 mb-6">
            <SummaryLine label="Subtotal" value={`£${sub.toFixed(2)}`} />
            {discount > 0 && (
              <SummaryLine
                label={`Discount (${promoApplied})`}
                value={`−£${discountAmt.toFixed(2)}`}
                accent
              />
            )}
            <SummaryLine
              label="Shipping"
              value={shipping === 0 ? 'Complimentary' : `£${shipping.toFixed(2)}`}
              accent={shipping === 0}
            />
          </div>

          <div className="border-t border-sand pt-4 mb-6">
            <SummaryLine label="Total" value={`£${total.toFixed(2)}`} large />
          </div>

          {/* Promo code */}
          <div className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                className="flex-1 bg-parchment border border-sand px-3 py-2 text-xs font-sans text-bark placeholder-stone outline-none focus:border-bark transition-colors"
              />
              <button
                onClick={applyPromo}
                className="label-caps text-bark border border-bark px-3 py-2 text-[10px] hover:bg-bark hover:text-parchment transition-colors"
              >
                Apply
              </button>
            </div>
            {promoError && <p className="text-[10px] text-red-600 mt-1 font-sans">{promoError}</p>}
            {promoApplied && <p className="text-[10px] text-sage mt-1 font-sans">Code {promoApplied} applied ✓</p>}
            <p className="text-[10px] text-stone mt-1 font-sans">Try: SAVE10 or LUMIERE15</p>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="btn-gold w-full text-center block"
          >
            Complete your order
          </button>
        </div>
      </div>
    </div>
  )
}

function SummaryLine({ label, value, accent, large }: {
  label: string; value: string; accent?: boolean; large?: boolean
}) {
  return (
    <div className="flex justify-between items-baseline">
      <span className={`font-sans ${large ? 'label-caps text-bark' : 'text-xs text-stone'}`}>{label}</span>
      <span className={`font-accent ${large ? 'text-xl text-bark' : accent ? 'text-sm text-sage' : 'text-sm text-bark'}`}>
        {value}
      </span>
    </div>
  )
}
