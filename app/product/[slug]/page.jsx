import Navbar from "../../../components/navbar"
import Footer from "../../../components/footer"
import { findProduct } from "../../../data/products"
import Image from "next/image"
import { Suspense } from "react"
import BuyPanel from "./buy-panel"

export default function ProductDetail({ params }) {
  const product = findProduct(params.slug)
  if (!product) {
    return (
      <div>
        <Navbar />
        <main className="container" style={{ padding: "2rem 0" }}>
          <h1 className="h-hand" style={{ fontSize: 32 }}>
            Product not found
          </h1>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <main className="container mandala-bg" style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "1fr" }}>
        <div style={{ display: "grid", gap: "1rem", alignItems: "start", gridTemplateColumns: "1fr" }}>
          <Image
            src={product.img || "/placeholder.svg"}
            alt={product.name}
            width={1200}
            height={900}
            style={{ borderRadius: 16, width: "100%", height: "auto" }}
          />
          <div>
            <h1 className="h-hand" style={{ fontSize: 38 }}>
              {product.name}
            </h1>
            <p style={{ marginTop: 6, opacity: 0.8 }}>{product.description}</p>
          </div>
          <Suspense>
            <BuyPanel product={product} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  )
}
