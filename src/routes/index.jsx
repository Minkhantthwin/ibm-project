import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../shared/layouts/RootLayout.jsx'
import LandingPage from '../shared/pages/LandingPage.jsx'
import ProductsPage from '../shared/pages/ProductsPage.jsx'
import CartPage from '../shared/pages/CartPage.jsx'
import NotFound from '../shared/pages/NotFound.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'cart', element: <CartPage /> },
    ],
  },
])

export default router
