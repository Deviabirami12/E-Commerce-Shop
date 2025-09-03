import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header(){
  const { user, logout } = useAuth()
  const nav = [
    {to:'/',label:'Home'},
    {to:'/cart',label:'Cart'},
  ]
  return (
    <header className="container header">
      <div className="brand">
        <div className="logo">🛍️ DevShop</div>
        <div style={{fontSize:12,color:'var(--muted)'}}>Colorful Ecommerce UI</div>
      </div>
      <nav className="nav">
        {nav.map(n=> (
          <Link key={n.to} to={n.to}>{n.label}</Link>
        ))}
        {user ? (
          <>
            <Link to="/admin/products" className="primary">Admin</Link>
            <button className="btn btn-primary" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="primary">Login</Link>
          </>
        )}
      </nav>
    </header>
  )
}
