import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCartStore } from '@/store/cart'
import { imgUrl } from '@/data/products'

type Step = 'shipping' | 'payment'

interface ShippingForm {
  firstName: string; lastName: string; email: string
  address: string; city: string; postcode: string; country: string
}

interface PaymentForm {
  cardName: string; cardNumber: string; expiry: string; cvv: string
}

const EMPTY_SHIPPING: ShippingForm = {
  firstName: '', lastName: '', email: '', address: '', city: '', postcode: '', country: 'United Kingdom',
}
const EMPTY_PAYMENT: PaymentForm = { cardName: '', cardNumber: '', expiry: '', cvv: '' }

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore()
  const navigate                       = useNavigate()
  const [step, setStep]                = useState<Step>('shipping')
  const [shipping, setShipping]        = useState<ShippingForm>(EMPTY_SHIPPING)
  const [payment, setPayment]          = useState<PaymentForm>(EMPTY_PAYMENT)
  const [errors, setErrors]            = useState<Partial<ShippingForm & PaymentForm>>({})
  const [placing, setPlacing]          = useState(false)

  const sub      = subtotal()
  const shipCost = sub >= 60 ? 0 : 4.95
  const total    = sub + shipCost

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <p className="font-display text-2xl italic text-bark mb-6">Your bag is empty</p>
        <Link to="/shop" className="btn-gold">Shop the collection</Link>
      </div>
    )
  }

  function validateShipping(): boolean {
    const errs: Partial<ShippingForm> = {}
    if (!shipping.firstName.trim()) errs.firstName = 'Required'
    if (!shipping.lastName.trim())  errs.lastName  = 'Required'
    if (!shipping.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required'
    if (!shipping.address.trim())   errs.address   = 'Required'
    if (!shipping.city.trim())      errs.city      = 'Required'
    if (!shipping.postcode.trim())  errs.postcode  = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function validatePayment(): boolean {
    const errs: Partial<PaymentForm> = {}
    if (!payment.cardName.trim()) errs.cardName = 'Required'
    if (payment.cardNumber.replace(/\s/g, '').length < 16) errs.cardNumber = 'Enter a valid card number'
    if (!payment.expiry.match(/^\d{2}\/\d{2}$/)) errs.expiry = 'Format: MM/YY'
    if (payment.cvv.length < 3) errs.cvv = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleShippingNext() {
    if (validateShipping()) { setStep('payment'); window.scrollTo(0, 0) }
  }

  async function handlePlaceOrder() {
    if (!validatePayment()) return
    setPlacing(true)
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1200))
    clearCart()
    navigate('/order-confirmation')
  }

  function updateShipping(field: keyof ShippingForm, value: string) {
    setShipping((s) => ({ ...s, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function updatePayment(field: keyof PaymentForm, value: string) {
    let v = value
    if (field === 'cardNumber') {
      v = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    }
    if (field === 'expiry') {
      v = value.replace(/\D/g, '').slice(0, 4)
      if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2)
    }
    if (field === 'cvv') v = value.replace(/\D/g, '').slice(0, 4)
    setPayment((p) => ({ ...p, [field]: v }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="label-caps mb-2">Secure checkout</p>
        <h1 className="font-display text-3xl italic text-bark">Complete your order</h1>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-10">
        {(['shipping', 'payment'] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`flex items-center gap-2 ${step === s ? 'text-bark' : step === 'payment' && s === 'shipping' ? 'text-sage' : 'text-stone'}`}>
              <div className={`w-6 h-6 flex items-center justify-center text-xs font-sans ${
                step === s ? 'bg-bark text-parchment' :
                step === 'payment' && s === 'shipping' ? 'bg-sage text-parchment' :
                'bg-linen border border-sand text-stone'
              }`}>
                {step === 'payment' && s === 'shipping' ? '✓' : i + 1}
              </div>
              <span className="label-caps text-[10px]">{s}</span>
            </div>
            {i < 1 && <div className="w-8 h-px bg-sand" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">

        {/* Form */}
        <div>
          {step === 'shipping' && (
            <div className="space-y-5">
              <p className="font-display italic text-bark text-lg mb-6">Shipping details</p>
              <div className="grid grid-cols-2 gap-4">
                <Field label="First name" error={errors.firstName}>
                  <input value={shipping.firstName} onChange={(e) => updateShipping('firstName', e.target.value)} placeholder="Jane" className={inputCls(errors.firstName)} />
                </Field>
                <Field label="Last name" error={errors.lastName}>
                  <input value={shipping.lastName} onChange={(e) => updateShipping('lastName', e.target.value)} placeholder="Smith" className={inputCls(errors.lastName)} />
                </Field>
              </div>
              <Field label="Email address" error={errors.email}>
                <input type="email" value={shipping.email} onChange={(e) => updateShipping('email', e.target.value)} placeholder="jane@example.com" className={inputCls(errors.email)} />
              </Field>
              <Field label="Address" error={errors.address}>
                <input value={shipping.address} onChange={(e) => updateShipping('address', e.target.value)} placeholder="123 Lumière Lane" className={inputCls(errors.address)} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="City" error={errors.city}>
                  <input value={shipping.city} onChange={(e) => updateShipping('city', e.target.value)} placeholder="London" className={inputCls(errors.city)} />
                </Field>
                <Field label="Postcode" error={errors.postcode}>
                  <input value={shipping.postcode} onChange={(e) => updateShipping('postcode', e.target.value)} placeholder="SW1A 1AA" className={inputCls(errors.postcode)} />
                </Field>
              </div>
              <Field label="Country">
                <select value={shipping.country} onChange={(e) => updateShipping('country', e.target.value)} className={inputCls()}>
                  {['United Kingdom', 'Ireland', 'France', 'Germany', 'Netherlands', 'Other'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <button onClick={handleShippingNext} className="btn-gold w-full mt-4">
                Continue to payment →
              </button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setStep('shipping')} className="label-caps text-stone hover:text-bark transition-colors text-[10px]">
                  ← Edit shipping
                </button>
                <div className="flex-1 h-px bg-sand" />
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#6B8F71" strokeWidth={2} strokeLinecap="round">
                  <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                <p className="text-xs text-stone font-sans">Secure payment</p>
              </div>

              <p className="font-display italic text-bark text-lg">Payment details</p>
              <p className="text-xs text-stone font-sans">This is a demo — no real payment is processed. Use any card number.</p>

              <Field label="Name on card" error={errors.cardName}>
                <input value={payment.cardName} onChange={(e) => updatePayment('cardName', e.target.value)} placeholder="Jane Smith" className={inputCls(errors.cardName)} />
              </Field>
              <Field label="Card number" error={errors.cardNumber}>
                <input value={payment.cardNumber} onChange={(e) => updatePayment('cardNumber', e.target.value)} placeholder="4242 4242 4242 4242" className={inputCls(errors.cardNumber)} maxLength={19} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry" error={errors.expiry}>
                  <input value={payment.expiry} onChange={(e) => updatePayment('expiry', e.target.value)} placeholder="MM/YY" className={inputCls(errors.expiry)} maxLength={5} />
                </Field>
                <Field label="CVV" error={errors.cvv}>
                  <input value={payment.cvv} onChange={(e) => updatePayment('cvv', e.target.value)} placeholder="123" className={inputCls(errors.cvv)} type="password" maxLength={4} />
                </Field>
              </div>
              <button onClick={handlePlaceOrder} disabled={placing} className="btn-gold w-full mt-4 disabled:opacity-60">
                {placing ? 'Placing order…' : `Pay £${total.toFixed(2)}`}
              </button>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-linen border border-sand p-6 lg:sticky lg:top-24">
          <p className="label-caps mb-5">Your order</p>
          <div className="divide-y divide-sand mb-5">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3 py-3">
                <div className="w-14 h-14 bg-parchment shrink-0 overflow-hidden">
                  <img src={imgUrl(product.imageId, 'sm')} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display italic text-bark text-xs leading-snug">{product.name}</p>
                  <p className="text-[10px] text-stone font-sans mt-0.5">Qty {quantity}</p>
                </div>
                <p className="font-accent text-sm text-bark shrink-0">£{(product.price * quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t border-sand pt-4">
            <div className="flex justify-between text-xs font-sans">
              <span className="text-stone">Subtotal</span>
              <span className="text-bark">£{sub.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs font-sans">
              <span className="text-stone">Shipping</span>
              <span className={shipCost === 0 ? 'text-sage' : 'text-bark'}>{shipCost === 0 ? 'Complimentary' : `£${shipCost.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between items-baseline border-t border-sand pt-3 mt-3">
              <span className="label-caps text-bark">Total</span>
              <span className="font-accent text-xl text-bark">£{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label-caps text-[10px] mb-1.5 block">{label}</label>
      {children}
      {error && <p className="text-[10px] text-red-600 mt-1 font-sans">{error}</p>}
    </div>
  )
}

function inputCls(error?: string) {
  return `w-full bg-parchment border ${error ? 'border-red-400' : 'border-sand'} px-3 py-2.5 text-sm font-sans text-bark placeholder-stone outline-none focus:border-bark transition-colors`
}
