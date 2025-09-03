import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import client from '../api/axiosClient'

export default function Cart(){
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    client.get('/cart/')
      .then(r=> setItems(r.data))
      .catch(()=>{
        // fallback to localStorage cart
        const local = JSON.parse(localStorage.getItem('cart')||'[]')
        setItems(local)
      })
  },[])

  const updateQty = (idx, q) => {
    const copy = [...items]
    copy[idx].quantity = q
    setItems(copy)
    localStorage.setItem('cart', JSON.stringify(copy))
  }

  const removeItem = (idx) => {
    const copy = [...items]
    copy.splice(idx,1)
    setItems(copy)
    localStorage.setItem('cart', JSON.stringify(copy))
  }

  const total = items.reduce((s,i)=> s + (i.price ? i.price*i.quantity : 0), 0)

  return (
    <div className="container">
      <h2>Cart</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20}}>
        <div>
          {items.length===0 ? <p>Your cart is empty. <Link to="/">Shop now</Link></p> : (
            items.map((it,idx)=> (
              <div key={idx} className="card" style={{display:'flex',gap:12,alignItems:'center'}}>
                <img src={it.image||'/placeholder.png'} alt={it.name} style={{width:100,height:80,objectFit:'cover',borderRadius:8}}/>
                <div style={{flex:1}}>
                  <h4>{it.name}</h4>
                  <div style={{color:'var(--muted)'}}>₹{it.price} x</div>
                  <input className="input" type="number" value={it.quantity} min="1" onChange={e=> updateQty(idx, Number(e.target.value))} style={{width:80}} />
                </div>
                <div>
                  <button className="btn btn-ghost" onClick={()=> removeItem(idx)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="card cart-panel">
          <h3>Order summary</h3>
          <p>Items: {items.length}</p>
          <p style={{fontWeight:700}}>Total: ₹{total}</p>
          <div style={{marginTop:12}}>
            <Link to="/checkout" className="btn btn-primary">Proceed to Checkout</Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
