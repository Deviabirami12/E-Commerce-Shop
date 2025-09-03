import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import client from '../api/axiosClient'

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const navigate = useNavigate()

  useEffect(()=>{
    client.get(`/products/${id}/`).then(r=> setProduct(r.data)).catch(e=> console.error(e))
  },[id])

  const addToCart = async ()=>{
    try{
      const payload = { product: id, quantity: qty }
      // if backend cart add endpoint exists
      await client.post('/cart/add/', payload)
      navigate('/cart')
    } catch(e){
      // fallback to localStorage cart
      const stored = JSON.parse(localStorage.getItem('cart')||'[]')
      const idx = stored.findIndex(i=> i.product === Number(id))
      if (idx>-1) stored[idx].quantity += qty
      else stored.push({ product: Number(id), quantity: qty, name: product?.name, price: product?.price, image: product?.image })
      localStorage.setItem('cart', JSON.stringify(stored))
      navigate('/cart')
    }
  }

  if(!product) return <div className="container">Loading...</div>

  return (
    <div className="container">
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20}}>
        <div className="card">
          <img src={product.image||'/placeholder.png'} alt={product.name} />
          <h2>{product.name}</h2>
          <p style={{color:'var(--muted)'}}>{product.description}</p>
        </div>
        <aside className="card">
          <div className="price">₹{product.price}</div>
          <label>Quantity</label>
          <input type="number" min="1" value={qty} onChange={e=> setQty(Number(e.target.value))} className="input" />
          <button className="btn btn-primary" onClick={addToCart}>Add to cart</button>
        </aside>
      </div>
    </div>
  )
}
