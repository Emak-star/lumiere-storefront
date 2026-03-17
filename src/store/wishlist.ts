import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/types'

interface WishlistStore {
  items: Product[]
  toggle:    (product: Product) => void
  has:       (productId: string) => boolean
  remove:    (productId: string) => void
  clearAll:  () => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const exists = get().items.some((p) => p.id === product.id)
        set((s) => ({
          items: exists
            ? s.items.filter((p) => p.id !== product.id)
            : [...s.items, product],
        }))
      },

      has: (productId) => get().items.some((p) => p.id === productId),

      remove: (productId) =>
        set((s) => ({ items: s.items.filter((p) => p.id !== productId) })),

      clearAll: () => set({ items: [] }),
    }),
    { name: 'lumiere-wishlist' }
  )
)
