import React, { useEffect, useState } from 'react'
import client from '../api/axiosClient'
import { Link } from 'react-router-dom'

export default function Home(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    client.get('/products/')
      .then(r=> setProducts(r.data))
      .catch(e=> console.error(e))
      .finally(()=> setLoading(false))
  },[])

  return (
    <div className="container">
      <div className="hero">
        <div>
          <h2>Welcome to DevShop</h2>
          <p style={{color:'var(--muted)'}}>Beautiful UI connected to your Django DRF backend.</p>
        </div>
        <div className="badge">New collection</div>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {products.map(p=> (
            <article className="card" key={p.id}>
              <img src={p.image || '/placeholder.png'} alt={p.name} />
              <h3>{p.name}</h3>
              <div className="price">₹{p.price}</div>
              <div style={{marginTop:'auto',display:'flex',gap:8}}>
                <Link to={`/product/${p.id}`} className="btn btn-ghost">View</Link>
                <Link to={`/product/${p.id}`} className="btn btn-primary">Add to Cart</Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
