import Navbar from "../../components/navbar"
import Footer from "../../components/footer"
import ProductCard from "../../components/product-card"
import { products, CATEGORIES } from "../../data/products"
import Link from "next/link"

export default function ShopPage({ searchParams }) {
  const active = searchParams?.cat || "all"
  const filtered = active === "all" ? products : products.filter((p) => p.category === active)

  return (
    <div>
      <Navbar />
      <section className="container mandala-bg" style={{ paddingTop: "1.25rem" }}>
        <h1 className="h-hand" style={{ fontSize: 36 }}>
          Shop
        </h1>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginTop: ".5rem" }}>
          <Link className={`chip ${active === "all" ? "active" : ""}`} href="/shop">
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} className={`chip ${active === c.id ? "active" : ""}`} href={`/shop?cat=${c.id}`}>
              {c.name}
            </Link>
          ))}
        </div>
      </section>
      <section className="container" style={{ marginTop: "1rem" }}>
        <div className="grid products">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
