import { useState, useMemo } from 'react'
import { PRODUCTS } from '@/data/products'
import type { FilterState, Product } from '@/types'

export function useFilter(initialCategory: string = 'all') {
  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory as FilterState['category'],
    sortBy: 'featured',
    maxPrice: 200,
  })

  const filtered = useMemo<Product[]>(() => {
    let list = [...PRODUCTS]

    if (filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category)
    }

    list = list.filter((p) => p.price <= filters.maxPrice)

    switch (filters.sortBy) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price);        break
      case 'price-desc': list.sort((a, b) => b.price - a.price);        break
      case 'rating':     list.sort((a, b) => b.rating - a.rating);      break
      case 'name':       list.sort((a, b) => a.name.localeCompare(b.name)); break
      case 'featured':   list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)); break
    }

    return list
  }, [filters])

  function setCategory(category: FilterState['category']) {
    setFilters((f) => ({ ...f, category }))
  }
  function setSortBy(sortBy: FilterState['sortBy']) {
    setFilters((f) => ({ ...f, sortBy }))
  }
  function setMaxPrice(maxPrice: number) {
    setFilters((f) => ({ ...f, maxPrice }))
  }
  function reset() {
    setFilters({ category: 'all', sortBy: 'featured', maxPrice: 200 })
  }

  return { filters, filtered, setCategory, setSortBy, setMaxPrice, reset }
}
