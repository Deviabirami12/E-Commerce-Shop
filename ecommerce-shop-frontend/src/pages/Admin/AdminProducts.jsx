import React, { useEffect, useState } from 'react';
import client from '../../api/axiosClient';


export default function AdminProducts(){
  const [products, setProducts] = useState([])
  const [formMode, setFormMode] = useState('')
  const [form, setForm] = useState({ name:'', price:0, description:'', image:'' })

  useEffect(()=>{
    fetch()
  },[])

  const fetch = ()=> client.get('/products/').then(r=> setProducts(r.data)).catch(e=> console.error(e))

  const handleCreate = async () => {
    const payload = new FormData()
    payload.append('name', form.name)
    payload.append('price', form.price)
    payload.append('description', form.description)
    if (form.image instanceof File) payload.append('image', form.image)
    try{
      await client.post('/products/', payload, { headers: { 'Content-Type': 'multipart/form-data' } })
      setForm({ name:'', price:0, description:'', image:'' })
      fetch()
    } catch(e){ alert('create failed') }
  }

  const handleDelete = async (id) => {
    if(!confirm('Delete product?')) return;
    await client.delete(`/products/${id}/`)
    fetch()
  }

  return (
    <div className="container">
      <h2>Admin - Products</h2>
      <div className="card">
        <h3>Create</h3>
        <input className="input" placeholder="Name" value={form.name} onChange={e=> setForm({...form,name:e.target.value})} />
        <input className="input" placeholder="Price" type="number" value={form.price} onChange={e=> setForm({...form,price:e.target.value})} />
        <textarea className="input" placeholder="Description" value={form.description} onChange={e=> setForm({...form,description:e.target.value})} />
        <input type="file" onChange={e=> setForm({...form,image: e.target.files[0]})} />
        <div style={{marginTop:8}}>
          <button className="btn btn-primary" onClick={handleCreate}>Create</button>
        </div>
      </div>

      <div style={{marginTop:16}} className="grid">
        {products.map(p=> (
          <div key={p.id} className="card">
            <img src={p.image||'/placeholder.png'} alt={p.name} />
            <h4>{p.name}</h4>
            <div>₹{p.price}</div>
            <div className="admin-actions">
              {/* Edit would open a modal - omitted for brevity */}
              <button className="btn btn-ghost" onClick={()=> handleDelete(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
