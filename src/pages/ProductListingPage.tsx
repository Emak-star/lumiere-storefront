import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useFilter } from '@/hooks/useFilter'
import { CATEGORIES } from '@/data/products'
import ProductGrid from '@/components/product/ProductGrid'
import type { FilterState } from '@/types'

const SORT_OPTIONS: { value: FilterState['sortBy']; label: string }[] = [
  { value: 'featured',   label: 'Featured' },
  { value: 'price-asc',  label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating',     label: 'Top rated' },
  { value: 'name',       label: 'Name A–Z' },
]

export default function ProductListingPage() {
  const { category } = useParams<{ category?: string }>()
  const { filters, filtered, setCategory, setSortBy, setMaxPrice, reset } = useFilter(category ?? 'all')

  // Sync URL param → filter state
  useEffect(() => {
    setCategory((category ?? 'all') as FilterState['category'])
  }, [category]) // eslint-disable-line react-hooks/exhaustive-deps

  const activeCategory = CATEGORIES.find((c) => c.value === filters.category)

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="mb-10 border-b border-sand pb-8">
        <p className="label-caps mb-2">Lumière collection</p>
        <h1 className="font-display text-3xl md:text-4xl italic text-bark">
          {activeCategory?.label ?? 'All products'}
        </h1>
        <p className="text-sm text-stone mt-2">{filtered.length} products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar filters */}
        <aside className="lg:w-52 shrink-0">
          <div className="sticky top-24 space-y-8">

            {/* Categories */}
            <div>
              <p className="label-caps mb-4">Category</p>
              <ul className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <li key={cat.value}>
                    <button
                      onClick={() => setCategory(cat.value as FilterState['category'])}
                      className={`text-sm font-sans w-full text-left transition-colors ${
                        filters.category === cat.value
                          ? 'text-bark font-medium'
                          : 'text-stone hover:text-bark'
                      }`}
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <p className="label-caps">Max price</p>
                <p className="text-xs font-sans text-stone">£{filters.maxPrice}</p>
              </div>
              <input
                type="range"
                min={20}
                max={200}
                step={10}
                value={filters.maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-gold cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-stone mt-1">
                <span>£20</span>
                <span>£200</span>
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={reset}
              className="label-caps text-stone hover:text-bark transition-colors text-[10px]"
            >
              Clear filters
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex gap-2 flex-wrap">
              {filters.category !== 'all' && (
                <FilterChip
                  label={activeCategory?.label ?? ''}
                  onRemove={() => setCategory('all')}
                />
              )}
              {filters.maxPrice < 200 && (
                <FilterChip
                  label={`Under £${filters.maxPrice}`}
                  onRemove={() => setMaxPrice(200)}
                />
              )}
            </div>
            <select
              value={filters.sortBy}
              onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
              className="text-xs font-sans text-bark bg-transparent border border-sand px-3 py-1.5 cursor-pointer outline-none"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  )
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-sand px-3 py-1 text-[10px] uppercase tracking-widest text-bark font-sans">
      {label}
      <button onClick={onRemove} className="text-stone hover:text-bark" aria-label="Remove filter">
        <svg width={10} height={10} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12"/>
        </svg>
      </button>
    </span>
  )
}
