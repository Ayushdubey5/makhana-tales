"use client"
import { useCart } from "../../../components/cart-context"

export default function BuyPanel({ product }) {
  const { add } = useCart()
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
      <span style={{ fontSize: 22, fontWeight: 700 }}>₹ {product.price}</span>
      <div style={{ display: "flex", gap: ".5rem" }}>
        <button className="btn" onClick={() => add(product)}>
          Add to Cart
        </button>
        <a className="btn primary" href="/cart" onClick={() => add(product)}>
          Buy Now
        </a>
      </div>
    </div>
  )
}
