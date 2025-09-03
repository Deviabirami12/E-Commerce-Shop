import React, { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';
import { useAuth } from './AuthContext';

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const { user } = useAuth()

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (user) {
      // fetch server cart and merge (optional)
      axiosClient.get('/cart/')
        .then(res => setCart(res.data))
        .catch(() => {})
    }
  }, [user])

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const idx = prev.findIndex(i => i.id === product.id)
      if (idx > -1) {
        const next = [...prev]
        next[idx].qty += qty
        return next
      }
      return [...prev, { ...product, qty }]
    })
  }

  const updateQty = (productId, qty) => {
    setCart(prev => prev.map(i => i.id === productId ? { ...i, qty } : i))
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.id !== productId))
  }

  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
