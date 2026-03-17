import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'
import ProductListingPage from '@/pages/ProductListingPage'
import ProductDetailPage from '@/pages/ProductDetailPage'
import CartPage from '@/pages/CartPage'
import CheckoutPage from '@/pages/CheckoutPage'
import OrderConfirmationPage from '@/pages/OrderConfirmationPage'
import WishlistPage from '@/pages/WishlistPage'
import NotFoundPage from '@/pages/NotFoundPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/"                    element={<HomePage />} />
          <Route path="/shop"                element={<ProductListingPage />} />
          <Route path="/shop/:category"      element={<ProductListingPage />} />
          <Route path="/product/:slug"       element={<ProductDetailPage />} />
          <Route path="/cart"                element={<CartPage />} />
          <Route path="/checkout"            element={<CheckoutPage />} />
          <Route path="/order-confirmation"  element={<OrderConfirmationPage />} />
          <Route path="/wishlist"            element={<WishlistPage />} />
          <Route path="*"                    element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
