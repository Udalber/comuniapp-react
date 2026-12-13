import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import AccountPage from './pages/AccountPage.jsx'
import BookDetailPage from './pages/BookDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import CheckoutAddressPage from './pages/CheckoutAddressPage.jsx'
import CheckoutConfirmationPage from './pages/CheckoutConfirmationPage.jsx'
import CheckoutPaymentPage from './pages/CheckoutPaymentPage.jsx'
import CheckoutReviewPage from './pages/CheckoutReviewPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SwaggerPage from './pages/SwaggerPage.jsx'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="swagger" element={<SwaggerPage />} />
              <Route path="catalog" element={<CatalogPage />} />
              <Route path="catalog/:slug" element={<BookDetailPage />} />
              <Route path="cart" element={<CartPage />} />
              <Route
                path="checkout/address"
                element={
                  <ProtectedRoute>
                    <CheckoutAddressPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="checkout/payment"
                element={
                  <ProtectedRoute>
                    <CheckoutPaymentPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="checkout/review"
                element={
                  <ProtectedRoute>
                    <CheckoutReviewPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="checkout/confirmation"
                element={
                  <ProtectedRoute>
                    <CheckoutConfirmationPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="account"
                element={
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="orders"
                element={
                  <ProtectedRoute>
                    <OrdersPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
