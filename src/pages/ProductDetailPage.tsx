import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getProductBySlug, getRelatedProducts, imgUrl } from '@/data/products'
import { useCartStore } from '@/store/cart'
import { Stars } from '@/components/product/ProductCard'
import ProductCard from '@/components/product/ProductCard'
import WishlistButton from '@/components/ui/WishlistButton'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const product = slug ? getProductBySlug(slug) : undefined

  const [activeImg, setActiveImg]   = useState(0)
  const [qty, setQty]               = useState(1)
  const [added, setAdded]           = useState(false)
  const [openTab, setOpenTab]       = useState<string | null>('description')
  const addItem                     = useCartStore((s) => s.addItem)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <p className="font-display text-2xl italic text-bark mb-4">Product not found</p>
        <Link to="/shop" className="btn-outline text-sm">Back to shop</Link>
      </div>
    )
  }

  const related = getRelatedProducts(product, 4)

  function handleAdd() {
    addItem(product!, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  function handleBuyNow() {
    addItem(product!, qty)
    navigate('/cart')
  }

  const accordionItems = [
    { key: 'description', label: 'Description',   content: product.description },
    { key: 'howToUse',    label: 'How to use',    content: product.howToUse },
    { key: 'ingredients', label: 'Ingredients',   content: product.ingredients },
  ]

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-[10px] uppercase tracking-widest text-stone font-sans">
          <Link to="/" className="hover:text-bark transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-bark transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop/${product.category}`} className="hover:text-bark transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-bark">{product.name}</span>
        </nav>

        {/* Main layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mb-20">

          {/* Gallery */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3 w-16 shrink-0">
              {product.images.map((id, i) => (
                <button
                  key={id}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square overflow-hidden bg-linen border transition-colors ${
                    activeImg === i ? 'border-bark' : 'border-transparent hover:border-sand'
                  }`}
                >
                  <img
                    src={imgUrl(id, 'sm')}
                    alt={`${product.name} view ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="flex-1 aspect-square overflow-hidden bg-linen">
              <img
                src={imgUrl(product.images[activeImg], 'lg')}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-cover transition-image hover:scale-105"
              />
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            {product.badge && (
              <span className="label-caps text-stone mb-3">{product.badge}</span>
            )}
            <div className="flex items-start justify-between gap-4 mb-2">
              <h1 className="font-display text-3xl italic text-bark">{product.name}</h1>
              <WishlistButton product={product} size="md" />
            </div>

            <div className="flex items-center gap-4 mb-4">
              <Stars rating={product.rating} count={product.reviewCount} size="md" />
            </div>

            <p className="font-accent text-3xl text-bark mb-1">£{product.price}</p>
            <p className="label-caps text-stone text-[10px] mb-6">{product.size} · {product.sku}</p>

            <p className="text-sm text-stone leading-relaxed mb-8 font-sans">
              {product.shortDescription}
            </p>

            {/* Skin type badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.skinType.map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-widest border border-sand text-stone px-2.5 py-1 font-sans">
                  {t}
                </span>
              ))}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-4">
              <p className="label-caps">Quantity</p>
              <div className="flex items-center border border-sand">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center text-bark hover:bg-linen transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-sans text-bark">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.stockCount, qty + 1))}
                  className="w-10 h-10 flex items-center justify-center text-bark hover:bg-linen transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <p className="text-[10px] text-stone font-sans">{product.stockCount} in stock</p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3.5 text-xs uppercase tracking-widest font-sans font-medium transition-colors ${
                  added
                    ? 'bg-sage text-parchment'
                    : 'bg-gold text-bark hover:bg-gold-dark'
                }`}
              >
                {added ? 'Added to bag ✓' : 'Add to bag'}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 text-xs uppercase tracking-widest font-sans font-medium border border-bark text-bark hover:bg-bark hover:text-parchment transition-colors"
              >
                Buy now
              </button>
            </div>

            {/* Trust signals */}
            <div className="border-t border-sand pt-6 space-y-2">
              {[
                'Complimentary shipping on orders over £60',
                'Free returns within 30 days',
                'Dermatologist tested',
              ].map((t) => (
                <p key={t} className="flex items-center gap-2 text-xs text-stone font-sans">
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#6B8F71" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {t}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="max-w-2xl mb-24 border-t border-sand">
          {accordionItems.map((item) => (
            <div key={item.key} className="border-b border-sand">
              <button
                onClick={() => setOpenTab(openTab === item.key ? null : item.key)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="label-caps text-bark">{item.label}</span>
                <svg
                  width={14} height={14} viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"
                  className={`transition-transform ${openTab === item.key ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {openTab === item.key && (
                <div className="pb-6">
                  <p className="text-sm text-stone leading-relaxed font-sans">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <p className="label-caps mb-2">You may also like</p>
            <h2 className="font-display text-2xl italic text-bark mb-10">From the same ritual</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
