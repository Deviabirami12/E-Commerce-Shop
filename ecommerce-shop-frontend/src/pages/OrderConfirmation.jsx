import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import client from '../api/axiosClient'

export default function OrderConfirmation(){
  const { id } = useParams()
  const [order, setOrder] = useState(null)

  useEffect(()=>{
    client.get(`/orders/${id}/`).then(r=> setOrder(r.data)).catch(()=> setOrder({ id }))
  },[id])

  return (
    <div className="container">
      <div className="card" style={{textAlign:'center'}}>
        <h2>Thank you — Order placed!</h2>
        <p>Your order id: <strong>{order?.id}</strong></p>
        <p><Link to="/">Continue shopping</Link></p>
      </div>
    </div>
  )
}
