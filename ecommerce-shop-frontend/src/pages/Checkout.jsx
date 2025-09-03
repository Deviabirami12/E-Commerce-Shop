import React, { useState, useEffect } from 'react'
import client from '../api/axiosClient'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    client.get('/cart/')
      .then(r=> setItems(r.data))
      .catch(()=> setItems(JSON.parse(localStorage.getItem('cart')||'[]')))
  },[])

  const handlePlaceOrder = async ()=>{
    try{
      const payload = { customer_name: name, shipping_address: address, items }
      const res = await client.post('/orders/', payload)
      // clear cart
      localStorage.removeItem('cart')
      navigate(`/order/${res.data.id}`)
    } catch (e) {
      // fallback: mock order
      const fakeId = Math.floor(Math.random()*100000)
      localStorage.removeItem('cart')
      navigate(`/order/${fakeId}`)
    }
  }

  const total = items.reduce((s,i)=> s + (i.price ? i.price*i.quantity : 0), 0)

  return (
    <div className="container">
      <h2>Checkout</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 380px', gap:20}}>
        <div className="form">
          <label>Name</label>
          <input className="input" value={name} onChange={e=> setName(e.target.value)} />
          <label>Shipping Address</label>
          <textarea className="input" value={address} onChange={e=> setAddress(e.target.value)} />
          <div style={{marginTop:12}}>
            <button className="btn btn-primary" onClick={handlePlaceOrder}>Place order (Mock)</button>
          </div>
        </div>

        <aside className="card">
          <h4>Summary</h4>
          <p>Items: {items.length}</p>
          <p style={{fontWeight:700}}>Total: ₹{total}</p>
        </aside>
      </div>
    </div>
  )
}
