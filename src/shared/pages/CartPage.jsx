import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { products } from '../../shared/data/products.js'
import { useCart } from '../context/CartContext.jsx'

export default function CartPage() {
  const { state, dispatch, count } = useCart()
  const items = useMemo(() => Object.values(state.items), [state])

  const lines = items.map(it => {
    const prod = products.find(p => p.id === it.id)
    const subtotal = prod ? prod.price * it.qty : 0
    return { ...it, product: prod, subtotal }
  })

  const total = lines.reduce((n, l) => n + l.subtotal, 0)

  return (
    <section className="section">
      <div className="container">
        <h1>Shopping Cart</h1>
        <p style={{color:'#475569', marginTop:4}}>Items in cart: <strong>{count}</strong></p>

        {lines.length === 0 ? (
          <div style={{marginTop:20}}>
            <p>Your cart is empty.</p>
            <Link to="/products" className="btn btn-primary" style={{marginTop:12}}>Continue Shopping</Link>
          </div>
        ) : (
          <div style={{marginTop:20}}>
            <div style={{display:'grid', gap:12}}>
              {lines.map(line => (
                <div key={line.id} className="card" style={{display:'grid', gridTemplateColumns:'80px 1fr auto', gap:12, alignItems:'center'}}>
                  <div style={{width:80, height:80, borderRadius:8, background:`url(${line.product?.image}) center/cover no-repeat`}} />
                  <div>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:8}}>
                      <h3 style={{margin:0}}>{line.product?.name}</h3>
                      <span className="price">${line.product?.price.toFixed(2)}</span>
                    </div>
                    <div style={{display:'flex', gap:8, alignItems:'center', marginTop:8}}>
                      <button className="btn btn-outline" onClick={()=>dispatch({type:'setQty', id:line.id, qty: line.qty - 1})}>-</button>
                      <span aria-live="polite">{line.qty}</span>
                      <button className="btn btn-outline" onClick={()=>dispatch({type:'setQty', id:line.id, qty: line.qty + 1})}>+</button>
                      <button className="btn btn-secondary" onClick={()=>dispatch({type:'remove', id:line.id})}>Delete</button>
                    </div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div>Subtotal</div>
                    <div className="price">${line.subtotal.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{marginTop:16, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <div style={{color:'#475569'}}>Total</div>
                <div className="price" style={{fontSize:'1.5rem'}}>${total.toFixed(2)}</div>
              </div>
              <div style={{display:'flex', gap:8}}>
                <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
                <button className="btn btn-primary">Checkout</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
