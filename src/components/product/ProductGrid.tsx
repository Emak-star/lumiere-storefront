import ProductCard from './ProductCard'
import type { Product } from '@/types'

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-3 animate-pulse">
          <div className="aspect-square bg-linen" />
          <div className="h-3 bg-linen w-1/3" />
          <div className="h-4 bg-linen w-2/3" />
          <div className="h-3 bg-linen w-1/2" />
        </div>
      ))}
    </div>
  )
}

export default function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-xl italic text-stone mb-3">No products found</p>
        <p className="text-sm text-stone font-sans">Try adjusting your filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
