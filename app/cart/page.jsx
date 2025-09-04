"use client"
import Navbar from "../../components/navbar"
import Footer from "../../components/footer"
import Image from "next/image"
import { useCart } from "../../components/cart-context"

export default function CartPage() {
  const { items, inc, dec, remove, total } = useCart()

  return (
    <div>
      <Navbar />
      <main className="container" style={{ padding: "1rem 0" }}>
        <h1 className="h-hand" style={{ fontSize: 36 }}>
          Your Cart
        </h1>

        {items.length === 0 ? (
          <p style={{ marginTop: 8 }}>Your basket is empty. Add some munch from the Shop!</p>
        ) : (
          <div className="grid" style={{ gridTemplateColumns: "1fr", gap: "1rem", marginTop: ".5rem" }}>
            {items.map((it) => (
              <div
                key={it.id}
                className="card"
                style={{ display: "grid", gridTemplateColumns: "96px 1fr auto", gap: ".75rem", alignItems: "center" }}
              >
                <Image
                  src={it.img || "/placeholder.svg"}
                  alt={it.name}
                  width={96}
                  height={72}
                  style={{ borderRadius: 8, width: 96, height: "auto" }}
                />
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <p className="h-hand" style={{ fontSize: 20 }}>
                      {it.name}
                    </p>
                    <strong>₹ {it.price}</strong>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: ".5rem", marginTop: ".25rem" }}>
                    <button className="btn" onClick={() => dec(it.id)} aria-label="Decrease">
                      -
                    </button>
                    <span aria-live="polite">{it.qty}</span>
                    <button className="btn" onClick={() => inc(it.id)} aria-label="Increase">
                      +
                    </button>
                    <button className="btn" onClick={() => remove(it.id)} aria-label="Remove">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 20, fontWeight: 700 }}>Total</span>
              <strong style={{ fontSize: 22 }}>₹ {total}</strong>
            </div>
            <button
              className="btn primary"
              onClick={() => alert("Checkout flow placeholder — integrate a payment provider.")}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
