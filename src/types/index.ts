export type Category = 'cleansers' | 'serums' | 'moisturisers' | 'treatments' | 'sets'

export interface Product {
  id: string
  slug: string
  name: string
  category: Category
  price: number
  rating: number
  reviewCount: number
  imageId: string      // Unsplash photo ID
  images: string[]     // array of Unsplash photo IDs for gallery
  size: string         // e.g. "30ml"
  sku: string
  badge?: string       // "Best seller" | "New" | "Save 15%"
  inStock: boolean
  stockCount: number
  shortDescription: string
  description: string
  ingredients: string
  howToUse: string
  skinType: string[]
  concerns: string[]
  isFeatured: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartStore {
  items: CartItem[]
  addItem:    (product: Product, qty?: number) => void
  removeItem: (productId: string) => void
  updateQty:  (productId: string, qty: number) => void
  clearCart:  () => void
  totalItems: () => number
  subtotal:   () => number
}

export interface FilterState {
  category: Category | 'all'
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name'
  maxPrice: number
}
