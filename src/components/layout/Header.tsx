'use client'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCartStore } from '@/store/cart'
import { useWishlistStore } from '@/store/wishlist'

const NAV = [
  { href: '/shop/cleansers',    label: 'Cleansers' },
  { href: '/shop/serums',       label: 'Serums' },
  { href: '/shop/moisturisers', label: 'Moisturisers' },
  { href: '/shop/treatments',   label: 'Treatments' },
  { href: '/shop/sets',         label: 'Sets' },
]

export default function Header() {
  const totalItems   = useCartStore((s) => s.totalItems())
  const wishlistCount = useWishlistStore((s) => s.items.length)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-parchment border-b border-sand">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link to="/" className="font-display text-xl tracking-widest2 text-bark italic shrink-0">
          Lumière
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <NavLink
              key={n.href}
              to={n.href}
              className={({ isActive }) =>
                `label-caps hover:text-bark transition-colors ${isActive ? 'text-bark border-b border-bark pb-px' : 'text-stone'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-5">
          {/* Wishlist */}
          <button
            onClick={() => navigate('/wishlist')}
            className="relative flex items-center gap-1.5 label-caps hover:text-bark transition-colors"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <HeartIcon />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-bark text-[10px] font-medium rounded-full flex items-center justify-center font-sans leading-none">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate('/cart')}
            className="relative flex items-center gap-1.5 label-caps hover:text-bark transition-colors"
            aria-label={`Bag (${totalItems} items)`}
          >
            <BagIcon />
            <span className="hidden sm:inline">Bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-bark text-[10px] font-medium rounded-full flex items-center justify-center font-sans leading-none">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-bark"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-parchment border-t border-sand px-6 py-4 flex flex-col gap-4">
          {NAV.map((n) => (
            <NavLink
              key={n.href}
              to={n.href}
              onClick={() => setMenuOpen(false)}
              className="label-caps text-stone hover:text-bark"
            >
              {n.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

function HeartIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )
}
function BagIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  )
}
function MenuIcon() {
  return (
    <svg width={20} height={20} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      <path d="M3 12h18M3 6h18M3 18h18"/>
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg width={20} height={20} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  )
}
