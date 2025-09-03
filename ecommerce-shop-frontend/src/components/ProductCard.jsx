import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }){
  return (
    <article style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={product.image || '/placeholder.png'} alt={product.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
        <h3 style={{ margin: '0.5rem 0' }}>{product.name}</h3>
      </Link>
      <p>₹{product.price}</p>
    </article>
  )
}
