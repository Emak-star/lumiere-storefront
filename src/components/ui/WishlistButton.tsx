import { useWishlistStore } from '@/store/wishlist'
import type { Product } from '@/types'

export default function WishlistButton({
  product,
  size = 'md',
}: {
  product: Product
  size?: 'sm' | 'md'
}) {
  const toggle  = useWishlistStore((s) => s.toggle)
  const isInList = useWishlistStore((s) => s.has(product.id))
  const sz      = size === 'sm' ? 14 : 18

  return (
    <button
      onClick={(e) => { e.preventDefault(); toggle(product) }}
      aria-label={isInList ? 'Remove from wishlist' : 'Add to wishlist'}
      style={{ transition: 'transform 0.15s' }}
      className="hover:scale-110 active:scale-95"
    >
      <svg
        width={sz}
        height={sz}
        viewBox="0 0 24 24"
        fill={isInList ? '#C9A882' : 'none'}
        stroke={isInList ? '#C9A882' : '#8B7355'}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}
