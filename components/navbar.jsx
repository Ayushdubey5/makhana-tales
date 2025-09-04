"use client"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "./cart-context"

export default function Navbar() {
  const { count } = useCart()
  return (
    <header
      className="nav mandala-bg"
      style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(247,239,229,.8)" }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Go home">
          <Image src="/images/logo.jpg" alt="Makhana Tales logo" width={40} height={40} style={{ borderRadius: 8 }} />
          <span className="h-hand" style={{ fontSize: 20, fontWeight: 700 }}>
            makhana tales
          </span>
        </Link>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link href="/shop">Shop</Link>
          <Link href="/about">Our Story</Link>
          <Link href="/cart">Cart ({count})</Link>
        </nav>
      </div>
    </header>
  )
}
