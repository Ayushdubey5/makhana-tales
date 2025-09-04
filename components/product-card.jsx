"use client"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "./cart-context"

export default function ProductCard({ product }) {
  const { add } = useCart()
  return (
    <div className="card">
      <Link href={`/product/${product.id}`} style={{ display: "block" }}>
        <Image
          src={product.img || "/placeholder.svg"}
          alt={product.name}
          width={800}
          height={600}
          style={{ width: "100%", height: "auto" }}
        />
      </Link>
      <div style={{ padding: ".75rem .85rem 1rem" }}>
        <h3 className="h-hand" style={{ fontSize: 22 }}>
          {product.name}
        </h3>
        <p style={{ opacity: 0.75, marginTop: 4 }}>{product.tagline}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <span style={{ fontWeight: 700 }}>₹ {product.price}</span>
          <button className="btn" onClick={() => add(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
