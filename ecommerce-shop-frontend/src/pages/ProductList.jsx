import React, { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import ProductCard from '../components/ProductCard';

export default function ProductList(){
  const [products, setProducts] = useState([])
  useEffect(() => {
    axiosClient.get('/products/')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
