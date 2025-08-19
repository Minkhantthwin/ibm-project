import { Outlet } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { CartProvider } from '../context/CartContext.jsx'

export default function RootLayout() {
  return (
    <CartProvider>
      <div className="app-container">
        <SiteHeader />
        <main className="app-main">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </CartProvider>
  )
}
