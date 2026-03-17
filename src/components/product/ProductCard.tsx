import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cart'
import { imgUrl } from '@/data/products'
import WishlistButton from '@/components/ui/WishlistButton'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="group flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-linen aspect-square">
        <img
          src={imgUrl(product.imageId, 'md')}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-image group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-bark text-parchment text-[10px] uppercase tracking-widest px-2.5 py-1 font-sans">
            {product.badge}
          </span>
        )}
        {/* Wishlist button */}
        <div className="absolute top-3 right-3">
          <WishlistButton product={product} size="md" />
        </div>
        {/* Quick add on hover */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAdd}
            className={`w-full py-3 text-xs uppercase tracking-widest font-sans font-medium transition-colors ${
              added
                ? 'bg-sage text-parchment'
                : 'bg-bark text-parchment hover:bg-stone'
            }`}
          >
            {added ? 'Added to bag ✓' : 'Add to bag'}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="pt-4 flex flex-col gap-1">
        <p className="label-caps text-stone text-[10px]">{product.category}</p>
        <Link to={`/product/${product.slug}`} className="font-display text-sm text-bark hover:text-stone transition-colors leading-snug">
          {product.name}
        </Link>
        <div className="flex items-center justify-between mt-1">
          <Stars rating={product.rating} count={product.reviewCount} />
          <p className="font-accent text-base text-bark">£{product.price}</p>
        </div>
      </div>
    </article>
  )
}

export function Stars({ rating, count, size = 'sm' }: { rating: number; count: number; size?: 'sm' | 'md' }) {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const sz    = size === 'sm' ? 10 : 13

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: full }).map((_, i) => (
          <StarFull key={`f${i}`} size={sz} />
        ))}
        {half && <StarHalf size={sz} />}
        {Array.from({ length: empty }).map((_, i) => (
          <StarEmpty key={`e${i}`} size={sz} />
        ))}
      </div>
      <span className={`font-sans text-stone ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}>
        ({count})
      </span>
    </div>
  )
}

function StarFull({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="#C9A882"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
}
function StarHalf({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24"><defs><linearGradient id="h"><stop offset="50%" stopColor="#C9A882"/><stop offset="50%" stopColor="#D4C5B0"/></linearGradient></defs><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="url(#h)"/></svg>
}
function StarEmpty({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="#D4C5B0"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
}
