import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    try{
      await login({ email, password })
      navigate('/')
    } catch (err) {
      alert('Login failed')
    }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:540, margin:'0 auto'}}>
        <h2>Login</h2>
        <form onSubmit={handle}>
          <label>Email</label>
          <input className="input" value={email} onChange={e=> setEmail(e.target.value)} />
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={e=> setPassword(e.target.value)} />
          <div style={{marginTop:12}}>
            <button className="btn btn-primary" type="submit">Login</button>
            <Link to="/signup" style={{marginLeft:12}}>Create account</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
