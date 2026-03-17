import { Link } from 'react-router-dom'
import { useWishlistStore } from '@/store/wishlist'
import { useCartStore } from '@/store/cart'
import { imgUrl } from '@/data/products'

export default function WishlistPage() {
  const { items, remove } = useWishlistStore()
  const addItem           = useCartStore((s) => s.addItem)

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <p className="font-display text-3xl italic text-bark mb-4">Your wishlist is empty</p>
        <p className="font-accent italic text-stone text-lg mb-10">Save the products you love</p>
        <Link to="/shop" className="btn-gold">Explore the collection</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="label-caps mb-2">Saved</p>
        <h1 className="font-display text-3xl italic text-bark">Your wishlist</h1>
        <p className="text-sm text-stone mt-1">{items.length} product{items.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
        {items.map((product) => (
          <article key={product.id} className="group flex flex-col">
            {/* Image */}
            <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-linen aspect-square">
              <img
                src={imgUrl(product.imageId, 'md')}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover transition-image group-hover:scale-105"
              />
              {/* Remove from wishlist */}
              <button
                onClick={(e) => { e.preventDefault(); remove(product.id) }}
                className="absolute top-3 right-3 text-stone hover:text-bark transition-colors"
                aria-label="Remove from wishlist"
              >
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12"/>
                </svg>
              </button>
              {/* Quick add */}
              <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <button
                  onClick={(e) => { e.preventDefault(); addItem(product) }}
                  className="w-full py-3 text-xs uppercase tracking-widest font-sans font-medium bg-bark text-parchment hover:bg-stone transition-colors"
                >
                  Add to bag
                </button>
              </div>
            </Link>

            {/* Info */}
            <div className="pt-4 flex flex-col gap-1">
              <p className="label-caps text-stone text-[10px] capitalize">{product.category}</p>
              <Link to={`/product/${product.slug}`} className="font-display text-sm italic text-bark hover:text-stone transition-colors leading-snug">
                {product.name}
              </Link>
              <div className="flex items-center justify-between mt-1">
                <button
                  onClick={() => { addItem(product); remove(product.id) }}
                  className="text-[10px] uppercase tracking-widest text-stone hover:text-bark font-sans transition-colors"
                >
                  Move to bag →
                </button>
                <p className="font-accent text-base text-bark">£{product.price}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
