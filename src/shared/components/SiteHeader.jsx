import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function SiteHeader() {
  const { count } = useCart()
  const { pathname } = useLocation()
  const onProducts = pathname.startsWith('/products')
  const onCart = pathname.startsWith('/cart')

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span role="img" aria-label="leaf">🌿</span> Paradise Nursery
        </Link>
        <nav className="nav" aria-label="Primary">
          {!onProducts && <Link to="/products">Products</Link>}
          {!onCart && <Link to="/cart">Cart</Link>}
          <Link to="/cart" className="cart" aria-label={`Cart with ${count} items`}>
            <span className="cart-icon" aria-hidden>🛒</span>
            <span className="cart-count" data-testid="cart-count">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
