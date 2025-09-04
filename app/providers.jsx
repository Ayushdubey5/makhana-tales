"use client"
import { CartProvider } from "../components/cart-context"

export default function Providers({ children }) {
  return <CartProvider>{children}</CartProvider>
}
