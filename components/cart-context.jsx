"use client"
import { createContext, useContext, useMemo, useState } from "react"

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // {id, name, price, img, qty}

  function add(product, qty = 1) {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.id === product.id)
      if (i >= 0) {
        const copy = [...prev]
        copy[i] = { ...copy[i], qty: copy[i].qty + qty }
        return copy
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, img: product.img, qty }]
    })
  }
  function remove(id) {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }
  function inc(id) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)))
  }
  function dec(id) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty - 1) } : p)))
  }
  const count = items.reduce((a, b) => a + b.qty, 0)
  const total = items.reduce((a, b) => a + b.qty * b.price, 0)

  const value = useMemo(() => ({ items, add, remove, inc, dec, count, total }), [items, count, total])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
