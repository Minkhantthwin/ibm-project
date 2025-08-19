import { useMemo, useState } from 'react'
import { categories, products } from '../../shared/data/products.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductsPage() {
  const [filter, setFilter] = useState('all')
  const { dispatch } = useCart()

  const data = useMemo(() => {
    if (filter === 'all') return products
    return products.filter(p => p.category === filter)
  }, [filter])

  return (
    <section className="section products">
      <div className="container">
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, marginBottom:20}}>
          <h1>Shop Plants</h1>
          <div>
            <label style={{marginRight:8}}>Category:</label>
            <select value={filter} onChange={e=>setFilter(e.target.value)}>
              <option value="all">All</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="grid">
          {data.map(p => (
            <div key={p.id} className="card product-card">
              <div className="product-thumb" style={{backgroundImage:`url(${p.image})`, backgroundSize:'cover', backgroundPosition:'center'}} />
              <h3>{p.name}</h3>
              <p className="price">${p.price.toFixed(2)}</p>
              <button className="btn btn-primary" onClick={()=>dispatch({type:'add', id:p.id})}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
