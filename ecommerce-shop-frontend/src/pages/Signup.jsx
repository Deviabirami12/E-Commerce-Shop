import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handle = async (e) => {
    e.preventDefault()
    try{
      await register({ email, password, name })
      alert('Account created - please login')
      navigate('/login')
    } catch (err) { alert('Signup failed') }
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:540, margin:'0 auto'}}>
        <h2>Create account</h2>
        <form onSubmit={handle}>
          <label>Name</label>
          <input className="input" value={name} onChange={e=> setName(e.target.value)} />
          <label>Email</label>
          <input className="input" value={email} onChange={e=> setEmail(e.target.value)} />
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={e=> setPassword(e.target.value)} />
          <div style={{marginTop:12}}>
            <button className="btn btn-primary" type="submit">Sign up</button>
          </div>
        </form>
      </div>
    </div>
  )
}
